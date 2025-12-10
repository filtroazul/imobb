import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Home, Building, Phone, Mail, MapPin, Bed, Bath, Square, Star } from 'lucide-react'
import PropertyCard from './components/PropertyCard.jsx'
import SearchForm from './components/SearchForm.jsx'
import PropertyModal from './components/PropertyModal.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import UploadManager from './components/UploadManager.jsx'
import MapComponent from './components/MapComponent.jsx'
import './App.css'

function App() {
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [favorites, setFavorites] = useState(new Set())
  const [filteredProperties, setFilteredProperties] = useState(null)

  const properties = [
    // Array vazio - propriedades serão adicionadas pelo usuário
    // Estrutura de exemplo para referência:
    // {
    //   id: 1,
    //   title: "Título da Propriedade",
    //   price: "R$ 000.000",
    //   type: "Venda", // ou "Aluguel"
    //   propertyType: "casa", // "apartamento", "casa", "condominio"
    //   status: "Ativo", // "Em Destaque", "Vendido", "Ativo"
    //   bedrooms: 3,
    //   bathrooms: 2,
    //   size: "150 m²",
    //   image: "caminho/para/imagem.jpg"
    // }
  ]

  const agents = [
    {
      id: 1,
      name: "Michael Rutter",
      role: "Agente de Compra",
      image: "https://via.placeholder.com/150x150/2563eb/ffffff?text=MR"
    },
    {
      id: 2,
      name: "Jim Daniels",
      role: "Agente de Venda",
      image: "https://via.placeholder.com/150x150/2563eb/ffffff?text=JD"
    },
    {
      id: 3,
      name: "Maya Daniels",
      role: "Executiva de Vendas",
      image: "https://via.placeholder.com/150x150/2563eb/ffffff?text=MD"
    }
  ]

  const testimonials = [
    {
      id: 1,
      text: "A equipe da AC Imóveis fez um trabalho excepcional me ajudando a comprar minha primeira casa. O alto nível de serviço.",
      author: "Susan Barkley",
      role: "Cliente Satisfeita"
    },
    {
      id: 2,
      text: "A equipe da AC Imóveis entregou essa expectativa e eu recomendaria altamente para qualquer pessoa.",
      author: "David DeLacruz",
      role: "Vendedor Satisfeito"
    },
    {
      id: 3,
      text: "A equipe da AC Imóveis entregou essa expectativa e eu recomendaria altamente para qualquer pessoa no mercado.",
      author: "Dan Gilmore",
      role: "Comprador Satisfeito"
    }
  ]

  const handleViewDetails = (property) => {
    setSelectedProperty(property)
    setIsModalOpen(true)
  }

  const handleToggleFavorite = (propertyId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(propertyId)) {
        newFavorites.delete(propertyId)
      } else {
        newFavorites.add(propertyId)
      }
      return newFavorites
    })
  }

  const handleSearch = (searchData) => {
    let filtered = properties

    if (searchData.location) {
      filtered = filtered.filter(property => 
        property.title.toLowerCase().includes(searchData.location.toLowerCase())
      )
    }

    if (searchData.propertyType) {
      filtered = filtered.filter(property => 
        property.propertyType === searchData.propertyType
      )
    }

    if (searchData.transactionType) {
      filtered = filtered.filter(property => 
        property.type.toLowerCase().includes(searchData.transactionType.toLowerCase())
      )
    }

    if (searchData.minPrice) {
      const minPrice = parseFloat(searchData.minPrice)
      filtered = filtered.filter(property => {
        const price = parseFloat(property.price.replace(/[^\d,]/g, '').replace(',', '.'))
        return price >= minPrice
      })
    }

    if (searchData.maxPrice) {
      const maxPrice = parseFloat(searchData.maxPrice)
      filtered = filtered.filter(property => {
        const price = parseFloat(property.price.replace(/[^\d,]/g, '').replace(',', '.'))
        return price <= maxPrice
      })
    }

    setFilteredProperties(filtered)
  }

  const handleUploadComplete = (uploadedFiles) => {
    console.log('Arquivos enviados:', uploadedFiles)
    // Aqui você pode atualizar o estado da aplicação com os novos arquivos
    // Por exemplo, adicionar as imagens a uma galeria ou associá-las a propriedades
    setIsUploadModalOpen(false)
  }

  // Função global para ser chamada pelo mapa
  React.useEffect(() => {
    window.viewPropertyDetails = (propertyId) => {
      const property = properties.find(p => p.id === propertyId)
      if (property) {
        handleViewDetails(property)
      }
    }
    
    return () => {
      delete window.viewPropertyDetails
    }
  }, [properties])

  const displayProperties = filteredProperties || properties

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <div className="text-2xl font-bold text-gray-900">
                AC Imóveis
              </div>
              <nav className="hidden md:flex space-x-6">
                <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">Home</a>
                <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">Propriedades</a>
                <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">Sobre</a>
                <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">Blog</a>
                <a href="#" className="text-gray-700 hover:text-gray-900 transition-colors">Contato</a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-gray-700">
                <Phone className="h-4 w-4" />
                <span>+55 11 9999-9999</span>
              </div>
              <Button 
                variant="outline"
                onClick={() => setIsUploadModalOpen(true)}
                className="mr-2"
              >
                Upload
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 transition-colors">
                Avaliação Gratuita
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 animate-fade-in">
            As Melhores Propriedades<br />
            Imobiliárias de Napa
          </h1>
          <p className="text-xl mb-8">explore</p>
          
          {/* Search Form */}
          <SearchForm 
            onSearch={handleSearch}
            className="max-w-4xl mx-auto bg-white text-gray-900"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="animate-fade-in-up">
              <div className="text-4xl font-bold text-blue-600 mb-2">7.000+</div>
              <div className="text-gray-700">CASAS VENDIDAS</div>
            </div>
            <div className="animate-fade-in-up" style={{animationDelay: '0.1s'}}>
              <div className="text-4xl font-bold text-blue-600 mb-2">R$ 1 BI</div>
              <div className="text-gray-700">EM VENDAS</div>
            </div>
            <div className="animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <div className="text-4xl font-bold text-blue-600 mb-2">1.000+</div>
              <div className="text-gray-700">CLIENTES SATISFEITOS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Listings Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Melhores Listagens Disponíveis
            </h2>
            <p className="text-gray-600">finest</p>
            {filteredProperties && (
              <p className="text-blue-600 mt-2">
                {filteredProperties.length} propriedade(s) encontrada(s)
              </p>
            )}
          </div>

          {/* Property Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button 
              variant="outline" 
              onClick={() => setFilteredProperties(null)}
              className={filteredProperties === null ? 'bg-blue-600 text-white' : ''}
            >
              Todas
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: '', transactionType: 'aluguel' })}
            >
              Para Aluguel
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: '', transactionType: 'venda' })}
            >
              Para Venda
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'apartamento', transactionType: '' })}
            >
              Apartamentos
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'casa', transactionType: '' })}
            >
              Casas
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'condominio', transactionType: '' })}
            >
              Condomínios
            </Button>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={handleViewDetails}
                onToggleFavorite={handleToggleFavorite}
                isFavorite={favorites.has(property.id)}
              />
            ))}
          </div>

          {displayProperties.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🏠</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Nenhuma propriedade cadastrada</h3>
              <p className="text-gray-500 text-lg mb-6">
                {filteredProperties === null 
                  ? "Comece adicionando suas primeiras propriedades usando o botão Upload no menu superior."
                  : "Nenhuma propriedade encontrada com os filtros selecionados."
                }
              </p>
              {filteredProperties === null ? (
                <Button 
                  onClick={() => setIsUploadModalOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Adicionar Propriedades
                </Button>
              ) : (
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => setFilteredProperties(null)}
                >
                  Ver Todas as Propriedades
                </Button>
              )}
            </div>
          )}

          {displayProperties.length > 0 && (
            <div className="text-center mt-8">
              <Button variant="outline">carregar mais listagens</Button>
            </div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Apaixonados por<br />
              ser diferentes
            </h2>
            <p className="text-gray-600">experiência</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8 hover:shadow-xl transition-shadow">
              <CardContent>
                <Home className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Venda sua casa</h3>
                <p className="text-gray-600 mb-6">
                  Fazemos uma avaliação gratuita para ter certeza de que você quer começar a vender.
                </p>
                <Button variant="outline">Leia mais</Button>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-xl transition-shadow">
              <CardContent>
                <Building className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Compre uma casa</h3>
                <p className="text-gray-600 mb-6">
                  Fazemos uma avaliação gratuita para ter certeza de que você quer começar a comprar.
                </p>
                <Button variant="outline">Leia mais</Button>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-xl transition-shadow">
              <CardContent>
                <MapPin className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Alugue uma Casa</h3>
                <p className="text-gray-600 mb-6">
                  Fazemos uma avaliação gratuita para ter certeza de que você quer começar a alugar.
                </p>
                <Button variant="outline">Leia mais</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Agents Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Conheça Nossos Agentes
            </h2>
            <p className="text-gray-600">profissionais</p>
            <p className="text-gray-600 max-w-2xl mx-auto mt-4">
              No vibrante bairro de São José, Califórnia, Sam é renomado entre residentes, 
              desenvolvedores de propriedades, empresas locais e profissionais do setor imobiliário.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {agents.map((agent) => (
              <Card key={agent.id} className="text-center overflow-hidden hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <img 
                    src={agent.image} 
                    alt={agent.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold mb-2">{agent.name}</h3>
                  <p className="text-gray-600">{agent.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              DEPOIMENTOS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="p-6 hover:shadow-xl transition-shadow">
                <CardContent>
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                  <div>
                    <div className="font-semibold">{testimonial.author}</div>
                    <div className="text-gray-500 text-sm">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Explore por Categoria
            </h2>
            <p className="text-gray-600">categorias</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="text-center p-6 hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent>
                <div className="text-4xl mb-4">🏠</div>
                <h3 className="font-semibold mb-2">Casas</h3>
                <p className="text-gray-600 text-sm">120 propriedades</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent>
                <div className="text-4xl mb-4">🏢</div>
                <h3 className="font-semibold mb-2">Apartamentos</h3>
                <p className="text-gray-600 text-sm">85 propriedades</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent>
                <div className="text-4xl mb-4">🏘️</div>
                <h3 className="font-semibold mb-2">Condomínios</h3>
                <p className="text-gray-600 text-sm">45 propriedades</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent>
                <div className="text-4xl mb-4">🏪</div>
                <h3 className="font-semibold mb-2">Comercial</h3>
                <p className="text-gray-600 text-sm">30 propriedades</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Localização das Propriedades
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore nossas propriedades no mapa interativo. Clique nos marcadores para ver detalhes 
              e encontrar a localização perfeita para você.
            </p>
          </div>
          <MapComponent properties={displayProperties} />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">AC Imóveis</h3>
              <p className="text-gray-400 mb-4">
                Sua presença digital está prestes a decolar
              </p>
              <div className="flex space-x-4">
                <Button variant="outline" size="sm">
                  Comparar Listagens
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Propriedades</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sobre</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Serviços</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Venda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compra</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Aluguel</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Avaliação</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+55 11 9999-9999</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>contato@napaimoveis.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>São Paulo, SP</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AC Imóveis. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Property Modal */}
      <PropertyModal
        property={selectedProperty}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onToggleFavorite={handleToggleFavorite}
        isFavorite={selectedProperty ? favorites.has(selectedProperty.id) : false}
      />

      {/* Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Gerenciar Uploads</h2>
                <Button
                  variant="ghost"
                  onClick={() => setIsUploadModalOpen(false)}
                >
                  ✕
                </Button>
              </div>
              <UploadManager onUploadComplete={handleUploadComplete} />
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Button */}
      <WhatsAppButton />
    </div>
  )
}

export default App

