import React, { useState, useEffect } from 'react'
import { supabase } from './supabase'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Home, Building, Phone, MapPin, Facebook, Instagram, MessageCircle, FileText, CheckCircle, AlertCircle } from 'lucide-react'
import SearchForm from './components/SearchForm.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import UploadManager from './components/UploadManager.jsx'
import MapComponent from './components/MapComponent.jsx'
import backgroundImage from './assets/new_background.jpg'
import './App.css'
import PropertyForm from './components/PropertyForm'
import AdminCodeModal from './components/AdminCodeModal.jsx'

function App() {
  const [isPropertyFormOpen, setIsPropertyFormOpen] = useState(false)
  const [isUploadManagerOpen, setIsUploadManagerOpen] = useState(false)
  const [filteredProperties, setFilteredProperties] = useState(null)
  const [currentSection, setCurrentSection] = useState('home')
  const [searchData, setSearchData] = useState({})
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    mensagem: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false)
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false)

  const properties = []

  const handleSearch = (searchData) => {
    console.log('Busca realizada:', searchData)
    setFilteredProperties([])
  }

  const handleUploadComplete = (uploadedFiles) => {
    console.log('Arquivos enviados:', uploadedFiles)
    setIsUploadManagerOpen(false)
    alert('Imóvel cadastrado e fotos enviadas com sucesso!')
  }

  const handleNavigation = (section) => {
    setCurrentSection(section)
  }

  const handleUploadClick = () => {
    if (isAdminAuthenticated) {
      setIsPropertyFormOpen(true)
    } else {
      setIsAdminModalOpen(true)
    }
  }

  const handleAdminSuccess = () => {
    setIsAdminAuthenticated(true)
    setIsAdminModalOpen(false)
    setIsPropertyFormOpen(true)
  }

  const handlePropertyFormSuccess = () => {
    setIsPropertyFormOpen(false)
    setIsUploadManagerOpen(true)
  }



  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const webhookUrl = 'https://data.widgets.wearekwid.com/api/webhook/35211616/4e0d5386a234b021348c1d955f3226204f6700cc78e1e612f43530ee24a3a0ba'
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome: formData.nome,
          telefone: formData.telefone,
          email: formData.email,
          mensagem: formData.mensagem,
          timestamp: new Date().toISOString(),
          source: 'ALEJOC Website'
        })
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          nome: '',
          telefone: '',
          email: '',
          mensagem: ''
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const displayProperties = filteredProperties || properties

  const renderHomeSection = () => (
    <>
      {/* Hero Section */}
      <section 
        className="relative text-secondary-foreground py-20"
        style={{
          backgroundImage: `linear-gradient(rgba(139, 0, 0, 0.8), rgba(75, 0, 0, 0.8)), url(${backgroundImage})`,
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-gold-dark">
            As Melhores Propriedades<br />
            Imobiliárias de Fortaleza
          </h1>
          <p className="text-xl mb-8 text-gold-dark hidden">explore</p>
          
          <SearchForm 
            onSearch={handleSearch}
            className="max-w-4xl mx-auto bg-card text-foreground"
          />
        </div>
      </section>



      {/* Best Listings Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Melhores Listagens Disponíveis
            </h2>
          </div>

          {/* Property Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'terreno', transactionType: 'venda' })}
              className={searchData.propertyType === 'terreno' ? 'bg-primary text-primary-foreground' : ''}
            >
              Terrenos
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'lote', transactionType: 'venda' })}
              className={searchData.propertyType === 'lote' ? 'bg-primary text-primary-foreground' : ''}
            >
              Lotes
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'apartamento_novo', transactionType: 'venda' })}
              className={searchData.propertyType === 'apartamento_novo' ? 'bg-primary text-primary-foreground' : ''}
            >
              Apartamentos Novos
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'apartamento_usado', transactionType: 'venda' })}
              className={searchData.propertyType === 'apartamento_usado' ? 'bg-primary text-primary-foreground' : ''}
            >
              Apartamentos Usados
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'casa_nova', transactionType: 'venda' })}
              className={searchData.propertyType === 'casa_nova' ? 'bg-primary text-primary-foreground' : ''}
            >
              Casas Novas
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'casa_usada', transactionType: 'venda' })}
              className={searchData.propertyType === 'casa_usada' ? 'bg-primary text-primary-foreground' : ''}
            >
              Casas Usadas
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: '', transactionType: 'aluguel' })}
              className={searchData.transactionType === 'aluguel' ? 'bg-primary text-primary-foreground' : ''}
            >
              Aluguel
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: '', transactionType: 'aluguel' })}
              className={searchData.transactionType === 'aluguel' ? 'bg-primary text-primary-foreground' : ''}
            >
              Aluguel
            </Button>
          </div>

          {/* Empty State */}
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="text-2xl font-semibold text-foreground mb-4">Nenhuma propriedade cadastrada</h3>
            <p className="text-muted-foreground text-lg mb-6">
              Comece adicionando suas primeiras propriedades usando o botão Upload no menu superior.
            </p>
            <Button 
              onClick={handleUploadClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Adicionar Propriedades
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Apaixonados por<br />
              ser diferentes
            </h2>
            <p className="text-gold-dark">experiência</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="text-center p-8 hover:shadow-xl transition-shadow">
              <CardContent>
                <Home className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Venda sua casa</h3>
                <p className="text-muted-foreground mb-6">
                  Fazemos uma avaliação gratuita para ter certeza de que você quer começar a vender.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-xl transition-shadow">
              <CardContent>
                <Building className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4">Compre uma casa</h3>
                <p className="text-muted-foreground mb-6">
                  Fazemos uma avaliação gratuita para ter certeza de que você quer começar a comprar.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  )

  const renderPropertiesSection = () => (
    <section className="py-16 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Nossas Propriedades
          </h2>
          <p className="text-gold-dark">Encontre o imóvel perfeito para você</p>
        </div>

        {/* Property Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'terreno', transactionType: 'venda' })}
              className={searchData.propertyType === 'terreno' ? 'bg-primary text-primary-foreground' : ''}
            >
              Terrenos
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'lote', transactionType: 'venda' })}
              className={searchData.propertyType === 'lote' ? 'bg-primary text-primary-foreground' : ''}
            >
              Lotes
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'apartamento_novo', transactionType: 'venda' })}
              className={searchData.propertyType === 'apartamento_novo' ? 'bg-primary text-primary-foreground' : ''}
            >
              Apartamentos Novos
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'apartamento_usado', transactionType: 'venda' })}
              className={searchData.propertyType === 'apartamento_usado' ? 'bg-primary text-primary-foreground' : ''}
            >
              Apartamentos Usados
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'casa_nova', transactionType: 'venda' })}
              className={searchData.propertyType === 'casa_nova' ? 'bg-primary text-primary-foreground' : ''}
            >
              Casas Novas
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: 'casa_usada', transactionType: 'venda' })}
              className={searchData.propertyType === 'casa_usada' ? 'bg-primary text-primary-foreground' : ''}
            >
              Casas Usadas
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: '', transactionType: 'aluguel' })}
              className={searchData.transactionType === 'aluguel' ? 'bg-primary text-primary-foreground' : ''}
            >
              Aluguel
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleSearch({ propertyType: '', transactionType: 'aluguel' })}
              className={searchData.transactionType === 'aluguel' ? 'bg-primary text-primary-foreground' : ''}
            >
              Aluguel
            </Button>
          </div>

        {/* Property List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProperties.length > 0 ? (
            displayProperties.map((property, index) => (
              <PropertyCard key={index} property={property} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <h3 className="text-xl font-semibold text-muted-foreground">
                Nenhum imóvel encontrado.
              </h3>
            </div>
          )}
        </div>
      </div>
    </section>
  )

  const renderAboutSection = () => (
    <section className="py-16 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Sobre Nós
          </h2>
          <p className="text-gold-dark">Nossa história e missão</p>
        </div>

        <div className="max-w-3xl mx-auto text-lg space-y-6">
          <p>
            A AH Imóveis nasceu com a missão de simplificar o mercado imobiliário em Fortaleza. Entendemos que a compra ou venda de um imóvel é um dos momentos mais importantes na vida de uma pessoa, e por isso, dedicamos nosso tempo e expertise para garantir que cada transação seja transparente, segura e eficiente.
          </p>
          <p>
            Nossa equipe é formada por profissionais apaixonados por imóveis e tecnologia. Utilizamos as ferramentas mais modernas do mercado para oferecer a você as melhores opções e o suporte necessário em todas as etapas do processo.
          </p>
          <p>
            Seja para encontrar o lar dos seus sonhos, o investimento perfeito ou para vender sua propriedade com agilidade, a AH Imóveis é a sua parceira ideal.
          </p>
        </div>
      </div>
    </section>
  )

  const renderContactSection = () => (
    <section className="py-16 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Fale Conosco
          </h2>
          <p className="text-muted-foreground">Estamos prontos para te atender</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <Phone className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold">Telefone</h3>
                <p className="text-muted-foreground">55 85 9992 8999</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold">Endereço</h3>
                <p className="text-muted-foreground">Rua Exemplo, 123 - Bairro, Fortaleza - CE</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Facebook className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold">Redes Sociais</h3>
                <p className="text-gold-dark">@ah.imobiliaria</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Instagram className="h-6 w-6 text-primary flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold">Instagram</h3>
                <p className="text-gold-dark">@ah.imobiliaria</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="p-6">
            <h3 className="text-2xl font-bold mb-4">Envie uma Mensagem</h3>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label htmlFor="nome" className="block text-sm font-medium text-foreground">Nome</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleFormChange}
                  required
                  className="mt-1 block w-full border border-input rounded-md shadow-sm p-2"
                />
              </div>
              <div>
                <label htmlFor="telefone" className="block text-sm font-medium text-foreground">Telefone</label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleFormChange}
                  required
                  className="mt-1 block w-full border border-input rounded-md shadow-sm p-2"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  required
                  className="mt-1 block w-full border border-input rounded-md shadow-sm p-2"
                />
              </div>
              <div>
                <label htmlFor="mensagem" className="block text-sm font-medium text-foreground">Mensagem</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows="4"
                  value={formData.mensagem}
                  onChange={handleFormChange}
                  required
                  className="mt-1 block w-full border border-input rounded-md shadow-sm p-2"
                ></textarea>
              </div>
              
              {submitStatus === 'success' && (
                <div className="flex items-center p-3 text-sm text-green-700 bg-green-100 rounded-lg" role="alert">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  Mensagem enviada com sucesso!
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="flex items-center p-3 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  Erro ao enviar mensagem. Tente novamente.
                </div>
              )}

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  )

  const renderFormSection = () => (
    <section className="py-16 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Formulário de Cadastro
          </h2>
          <p className="text-gold-dark">Cadastre seu imóvel</p>
        </div>
        <PropertyForm />
      </div>
    </section>
  )

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-background shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-gold-dark">AH Imóveis</div>
            <nav className="hidden md:flex space-x-6">
              <a 
                href="#" 
                onClick={() => handleNavigation('home')}
                className={`text-foreground hover:text-primary transition-colors ${currentSection === 'home' ? 'font-bold text-primary' : ''}`}
              >
                Início
              </a>
              <a 
                href="#" 
                onClick={() => handleNavigation('properties')}
                className={`text-foreground hover:text-primary transition-colors ${currentSection === 'properties' ? 'font-bold text-primary' : ''}`}
              >
                Imóveis
              </a>
              <a 
                href="#" 
                onClick={() => handleNavigation('about')}
                className={`text-foreground hover:text-primary transition-colors ${currentSection === 'about' ? 'font-bold text-primary' : ''}`}
              >
                Sobre
              </a>
              <a 
                href="#" 
                onClick={() => handleNavigation('contact')}
                className={`text-foreground hover:text-primary transition-colors ${currentSection === 'contact' ? 'font-bold text-primary' : ''}`}
              >
                Contato
              </a>
              <a 
                href="#" 
                onClick={() => handleNavigation('form')}
                className={`text-foreground hover:text-primary transition-colors ${currentSection === 'form' ? 'font-bold text-primary' : ''}`}
              >
                Formulário
              </a>
            </nav>
            <div className="flex items-center space-x-4">
              <div className="hidden lg:flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-sm text-foreground">55 85 9992 8999</span>
              </div>
              <Button 
                variant="outline"
                onClick={handleUploadClick}
                className="mr-2"
              >
                Admin / Upload
              </Button>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                Avaliação Gratuita
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Content Sections */}
      {currentSection === 'home' && renderHomeSection()}
      {currentSection === 'properties' && renderPropertiesSection()}
      {currentSection === 'about' && renderAboutSection()}
      {currentSection === 'contact' && renderContactSection()}
      {currentSection === 'form' && renderFormSection()}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 text-gold-dark">AH Imóveis</h3>
            <p className="text-gold-dark mb-4">
              Sua presença digital está prestes a decolar
            </p>
            <p className="text-gold-dark">
              &copy; 2024 AH Imóveis. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* PropertyForm Modal */}
      {isPropertyFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Cadastrar Novo Imóvel</h2>
                <Button
                  variant="ghost"
                  onClick={() => setIsPropertyFormOpen(false)}
                >
                  ✕
                </Button>
              </div>
              <PropertyForm onSuccess={handlePropertyFormSuccess} />
            </div>
          </div>
        </div>
      )}

      {/* UploadManager Modal */}
      {isUploadManagerOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Upload de Fotos do Imóvel</h2>
                <Button
                  variant="ghost"
                  onClick={() => setIsUploadManagerOpen(false)}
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
      <WhatsAppButton phoneNumber="5585999928999" />
      
      <AdminCodeModal 
        isOpen={isAdminModalOpen} 
        onClose={() => setIsAdminModalOpen(false)} 
        onSuccess={handleAdminSuccess} 
      />
    </div>
  )
}

export default App
