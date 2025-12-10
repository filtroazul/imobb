import React, { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card } from '@/components/ui/card.jsx'
import { MapPin, Search, Filter } from 'lucide-react'

const SearchForm = ({ onSearch, className = "" }) => {
  const [searchData, setSearchData] = useState({
    location: '',
    propertyType: '',
    transactionType: 'venda',
    minPrice: '',
    maxPrice: ''
  })

  const [showAdvanced, setShowAdvanced] = useState(false)

  const propertyTypes = [
    { value: '', label: 'Tipo de Imóvel' },
    { value: 'terreno', label: 'Terreno' },
    { value: 'lote', label: 'Lote' },
    { value: 'apartamento_novo', label: 'Apartamento Novo' },
    { value: 'apartamento_usado', label: 'Apartamento Usado' },
    { value: 'casa_nova', label: 'Casa Nova' },
    { value: 'casa_usada', label: 'Casa Usada' }
  ]

  const transactionTypes = [
    { value: 'venda', label: 'Para Venda' }
  ]

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch && onSearch(searchData)
  }

  return (
    <Card className={`p-6 shadow-lg ${className}`}>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          {/* Campo de localização */}
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Buscar por localização" 
              className="pl-10"
              value={searchData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
            />
          </div>

          {/* Tipo de propriedade */}
          <select 
            className="px-3 py-2 border border-border rounded-md text-foreground bg-card focus:ring-2 focus:ring-primary focus:border-primary"
            value={searchData.propertyType}
            onChange={(e) => handleInputChange('propertyType', e.target.value)}
          >
            {propertyTypes.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>

          {/* Tipo de transação - apenas venda */}
          <select 
            className="px-3 py-2 border border-border rounded-md text-foreground bg-card focus:ring-2 focus:ring-primary focus:border-primary"
            value={searchData.transactionType}
            onChange={(e) => handleInputChange('transactionType', e.target.value)}
          >
            {transactionTypes.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>

          {/* Botão de busca */}
          <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Search className="h-4 w-4 mr-2" />
            Buscar
          </Button>
        </div>

        {/* Filtros avançados */}
        <div className="flex items-center justify-between">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-muted-foreground hover:text-foreground"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filtros Avançados
          </Button>

          {Object.values(searchData).some(value => value !== '' && value !== 'venda') && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setSearchData({
                location: '',
                propertyType: '',
                transactionType: 'venda',
                minPrice: '',
                maxPrice: ''
              })}
              className="text-muted-foreground hover:text-foreground"
            >
              Limpar Filtros
            </Button>
          )}
        </div>

        {/* Seção de filtros avançados */}
        {showAdvanced && (
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Preço Mínimo
                </label>
                <Input
                  type="number"
                  placeholder="R$ 0"
                  value={searchData.minPrice}
                  onChange={(e) => handleInputChange('minPrice', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">
                  Preço Máximo
                </label>
                <Input
                  type="number"
                  placeholder="R$ 999.999.999"
                  value={searchData.maxPrice}
                  onChange={(e) => handleInputChange('maxPrice', e.target.value)}
                />
              </div>
            </div>
          </div>
        )}
      </form>
    </Card>
  )
}

export default SearchForm
