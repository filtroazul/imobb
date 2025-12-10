import React, { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Bed, Bath, Square, Heart, Share2, Eye } from 'lucide-react'

const PropertyCard = ({ property, onViewDetails, onToggleFavorite, isFavorite }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card 
      className={`overflow-hidden transition-all duration-300 cursor-pointer ${
        isHovered ? 'shadow-xl scale-105' : 'shadow-lg hover:shadow-lg'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails && onViewDetails(property)}
    >
      <div className="relative">
        <img 
          src={property.image} 
          alt={property.title}
          className="w-full h-48 object-cover transition-transform duration-300"
        />
        
        {/* Overlay com botões de ação */}
        <div className={`absolute inset-0 bg-black bg-opacity-0 transition-all duration-300 ${
          isHovered ? 'bg-opacity-20' : ''
        }`}>
          <div className={`absolute top-4 right-4 flex flex-col gap-2 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
          }`}>
            <Button
              size="sm"
              variant="secondary"
              className="w-10 h-10 p-0 bg-card/90 hover:bg-card"
              onClick={(e) => {
                e.stopPropagation()
                onToggleFavorite && onToggleFavorite(property.id)
              }}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-primary text-primary' : 'text-muted-foreground'}`} />
            </Button>
            
            <Button
              size="sm"
              variant="secondary"
              className="w-10 h-10 p-0 bg-card/90 hover:bg-card"
              onClick={(e) => {
                e.stopPropagation()
                // Implementar funcionalidade de compartilhar
                navigator.share && navigator.share({
                  title: property.title,
                  text: `Confira esta propriedade: ${property.title}`,
                  url: window.location.href
                })
              }}
            >
              <Share2 className="h-4 w-4 text-muted-foreground" />
            </Button>
            
            <Button
              size="sm"
              variant="secondary"
              className="w-10 h-10 p-0 bg-card/90 hover:bg-card"
              onClick={(e) => {
                e.stopPropagation()
                onViewDetails && onViewDetails(property)
              }}
            >
              <Eye className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        </div>
        
        {/* Badges de status */}
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className="bg-primary text-primary-foreground">{property.status}</Badge>
          <Badge variant="outline" className="bg-card/90">{property.type}</Badge>
        </div>
      </div>
      
      <CardContent className="p-6">
        <div className="text-2xl font-bold text-primary mb-2">
          {property.price}
        </div>
        <h3 className="text-xl font-semibold mb-4 line-clamp-2">{property.title}</h3>
        <div className="flex items-center gap-4 text-muted-foreground">
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4" />
            <span>{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4" />
            <span>{property.bathrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Square className="h-4 w-4" />
            <span>{property.size}</span>
          </div>
        </div>
        
        {/* Botão de ação que aparece no hover */}
        <div className={`mt-4 transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}>
          <Button 
            className="w-full"
            onClick={(e) => {
              e.stopPropagation()
              onViewDetails && onViewDetails(property)
            }}
          >
            Ver Detalhes
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default PropertyCard

