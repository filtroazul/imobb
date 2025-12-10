import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const PropertyForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    type: '',
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Formulário de Propriedade Enviado:', formData);
    
    // TODO: Aqui seria a lógica real de envio para o Supabase
    // const { data, error } = await supabase.from('properties').insert([formData]);
    
    alert('Imóvel cadastrado com sucesso! Agora faça upload das fotos.');
    
    // Limpar formulário
    setFormData({
      title: '',
      description: '',
      price: '',
      location: '',
      type: '',
    });
    
    // Chamar callback para abrir UploadManager
    if (onSuccess) {
      onSuccess();
    }
  };

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>Cadastrar Novo Imóvel</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Título do Imóvel</Label>
              <Input id="title" value={formData.title} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="price">Preço (R$)</Label>
              <Input id="price" type="number" value={formData.price} onChange={handleChange} required />
            </div>
          </div>

          <div>
            <Label htmlFor="location">Localização</Label>
            <Input id="location" value={formData.location} onChange={handleChange} required />
          </div>

          <div>
            <Label htmlFor="type">Tipo de Imóvel</Label>
            <select id="type" value={formData.type} onChange={handleChange} className="w-full p-2 border rounded-md" required>
              <option value="">Selecione o Tipo</option>
              <option value="casa">Casa</option>
              <option value="apartamento">Apartamento</option>
              <option value="terreno">Terreno</option>
            </select>
          </div>

          <div>
            <Label htmlFor="description">Descrição</Label>
            <textarea id="description" value={formData.description} onChange={handleChange} rows="4" className="w-full p-2 border rounded-md" required />
          </div>

          <Button type="submit" className="w-full">Cadastrar Imóvel</Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default PropertyForm;
