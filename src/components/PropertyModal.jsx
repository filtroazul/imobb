import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { 
  Bed, 
  Bath, 
  Square, 
  MapPin, 
  Calendar, 
  Heart, 
  Share2, 
  Phone, 
  Mail,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react'

const PropertyModal = ({ property, isOpen, onClose, onToggleFavorite, isFavorite }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  if (!property) return null

  // Para demonstração, vamos criar algumas imagens adicionais baseadas na imagem principal
  const images = [
    property.image,
    property.image, // Normalmente seriam imagens diferentes
    property.image
  ]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleContact = (type) => {
    if (type === 'phone') {
      window.open('tel:+5511999999999')
    } else if (type === 'email') {
      window.open('mailto:contato@napaimoveis.com?subject=Interesse na propriedade: ' + property.title)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>{property.title}</span>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onToggleFavorite && onToggleFavorite(property.id)}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  navigator.share && navigator.share({
                    title: property.title,
                    text: `Confira esta propriedade: ${property.title}`,
                    url: window.location.href
                  })
                }}
              >
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Galeria de imagens */}
          <div className="space-y-4">
            <div className="relative">
              <img
                src={images[currentImageIndex]}
                alt={property.title}
                className="w-full h-64 lg:h-80 object-cover rounded-lg"
              />
              
              {images.length > 1 && (
                <>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-card/80 hover:bg-card"
                    onClick={prevImage}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-card/80 hover:bg-card"
                    onClick={nextImage}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </>
              )}
              
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                {images.map((_, index) => (
                  <button
                    key={index}
                    className={`w-2 h-2 rounded-full ${
                      index === currentImageIndex ? 'bg-card' : 'bg-card/50'
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
            </div>

            {/* Badges de status */}
            <div className="flex gap-2">
              <Badge className="bg-primary text-primary-foreground">{property.status}</Badge>
              <Badge variant="outline">{property.type}</Badge>
            </div>
          </div>

          {/* Informações da propriedade */}
          <div className="space-y-6">
            {/* Preço */}
            <div>
              <div className="text-3xl font-bold text-primary mb-2">
                {property.price}
              </div>
              <div className="flex items-center text-muted-foreground">
                <MapPin className="h-4 w-4 mr-1" />
                <span>São Paulo, SP - Napa Valley</span>
              </div>
            </div>

            {/* Características */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Características</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <Bed className="h-6 w-6 mx-auto mb-1 text-primary" />
                    <div className="text-sm text-muted-foreground">Quartos</div>
                    <div className="font-semibold">{property.bedrooms}</div>
                  </div>
                  <div className="text-center">
                    <Bath className="h-6 w-6 mx-auto mb-1 text-primary" />
                    <div className="text-sm text-muted-foreground">Banheiros</div>
                    <div className="font-semibold">{property.bathrooms}</div>
                  </div>
                  <div className="text-center">
                    <Square className="h-6 w-6 mx-auto mb-1 text-primary" />
                    <div className="text-sm text-muted-foreground">Área</div>
                    <div className="font-semibold">{property.size}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Descrição */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Descrição</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Esta magnífica propriedade oferece o melhor em conforto e elegância. 
                  Com acabamentos de primeira qualidade e uma localização privilegiada, 
                  é perfeita para quem busca sofisticação e praticidade. A propriedade 
                  conta com amplos espaços, excelente iluminação natural e uma vista 
                  deslumbrante da região.
                </p>
              </CardContent>
            </Card>

            {/* Comodidades */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Comodidades</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                    Piscina
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                    Academia
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                    Garagem
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                    Jardim
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                    Segurança 24h
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                    Área Gourmet
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Botões de contato */}
            <div className="space-y-3">
              <Button 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => handleContact('phone')}
              >
                <Phone className="h-4 w-4 mr-2" />
                Ligar Agora
              </Button>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => handleContact('email')}
              >
                <Mail className="h-4 w-4 mr-2" />
                Enviar Email
              </Button>
            </div>

            {/* Informações adicionais */}
            <div className="text-xs text-muted-foreground flex items-center">
              <Calendar className="h-3 w-3 mr-1" />
              Atualizado em 09/09/2024
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default PropertyModal
