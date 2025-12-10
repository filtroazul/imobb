import React from 'react'
import { MessageCircle } from 'lucide-react'

const WhatsAppButton = ({ phoneNumber = "5585999928999", message = "Olá! Vim através do site da ALEJOC e gostaria de mais informações sobre imóveis." }) => {
  const handleWhatsAppClick = () => {
    // URL do WhatsApp com número e mensagem pré-definida
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    
    // Aqui você pode adicionar analytics ou tracking se necessário
    console.log('WhatsApp button clicked', { phoneNumber, timestamp: new Date() })
    
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleWhatsAppClick}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center group"
        aria-label="Contato via WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
        
        {/* Tooltip */}
        <div className="absolute right-full mr-3 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Fale conosco no WhatsApp
          <div className="absolute top-1/2 left-full transform -translate-y-1/2 border-4 border-transparent border-l-gray-800"></div>
        </div>
      </button>
    </div>
  )
}

export default WhatsAppButton
