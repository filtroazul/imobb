import React, { useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { MapPin } from 'lucide-react'

const MapComponent = ({ properties = [], center = [-23.5505, -46.6333], zoom = 12 }) => {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)

  useEffect(() => {
    // Carregar Leaflet dinamicamente
    const loadLeaflet = async () => {
      if (typeof window !== 'undefined' && !window.L) {
        // Carregar CSS do Leaflet
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
        document.head.appendChild(link)

        // Carregar JS do Leaflet
        const script = document.createElement('script')
        script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
        script.onload = initializeMap
        document.head.appendChild(script)
      } else if (window.L) {
        initializeMap()
      }
    }

    const initializeMap = () => {
      if (mapRef.current && window.L && !mapInstanceRef.current) {
        // Inicializar o mapa
        mapInstanceRef.current = window.L.map(mapRef.current).setView(center, zoom)

        // Adicionar camada de tiles
        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        }).addTo(mapInstanceRef.current)

        // Adicionar marcadores para as propriedades
        properties.forEach((property, index) => {
          // Coordenadas fictícias para demonstração (em uma aplicação real, essas viriam do banco de dados)
          const lat = center[0] + (Math.random() - 0.5) * 0.02
          const lng = center[1] + (Math.random() - 0.5) * 0.02

          const marker = window.L.marker([lat, lng]).addTo(mapInstanceRef.current)
          
          marker.bindPopup(`
            <div style="min-width: 200px;">
              <h3 style="margin: 0 0 8px 0; font-weight: bold;">${property.title}</h3>
              <p style="margin: 0 0 4px 0; color: #2563eb; font-weight: bold;">${property.price}</p>
              <p style="margin: 0 0 8px 0; font-size: 14px; color: #666;">
                ${property.bedrooms} quartos • ${property.bathrooms} banheiros • ${property.size}
              </p>
              <button 
                onclick="window.viewPropertyDetails(${property.id})" 
                style="
                  background: #2563eb; 
                  color: white; 
                  border: none; 
                  padding: 6px 12px; 
                  border-radius: 4px; 
                  cursor: pointer;
                  font-size: 14px;
                "
              >
                Ver Detalhes
              </button>
            </div>
          `)
        })

        // Ajustar o zoom para mostrar todos os marcadores
        if (properties.length > 0) {
          const group = new window.L.featureGroup(
            properties.map((_, index) => {
              const lat = center[0] + (Math.random() - 0.5) * 0.02
              const lng = center[1] + (Math.random() - 0.5) * 0.02
              return window.L.marker([lat, lng])
            })
          )
          mapInstanceRef.current.fitBounds(group.getBounds().pad(0.1))
        }
      }
    }

    loadLeaflet()

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [properties, center, zoom])

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Localização das Propriedades
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div 
          ref={mapRef} 
          className="w-full h-96 rounded-lg border"
          style={{ minHeight: '400px' }}
        />
        <div className="mt-4 text-sm text-gray-600">
          <p>📍 Clique nos marcadores para ver detalhes das propriedades</p>
          <p>🗺️ Use os controles do mapa para navegar e fazer zoom</p>
        </div>
      </CardContent>
    </Card>
  )
}

export default MapComponent

