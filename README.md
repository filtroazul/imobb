# AC Imóveis - Site Imobiliário Completo

## 🏠 Sobre o Projeto

Site imobiliário moderno e funcional desenvolvido em React com todas as funcionalidades solicitadas implementadas e testadas.

## ✨ Funcionalidades Implementadas

### 🔍 Sistema de Filtros
- Filtro por tipo de propriedade (Apartamentos, Casas, Condomínios)
- Filtro por tipo de transação (Venda/Aluguel)
- Busca por localização
- Filtros rápidos com botões

### 📱 Integração WhatsApp
- Botão flutuante para contato
- Mensagem pré-definida
- Pronto para integração com Kommo (webhook)

### 📤 Sistema de Upload
- Upload de imagens e vídeos
- Interface drag-and-drop
- Backend Flask integrado
- Suporte a múltiplos formatos

### 🗺️ Mapa Interativo
- Mapa funcional com Leaflet
- Controles de zoom
- Preparado para marcadores de propriedades

### 🏢 Interface Limpa
- Vitrine vazia pronta para propriedades
- Design responsivo
- Interface moderna com Tailwind CSS

## 🚀 Como Executar

### Frontend (React)
```bash
cd projeto_final
pnpm install
pnpm run dev --host
```

### Backend (Flask - para uploads)
```bash
cd upload_backend
source venv/bin/activate
pip install -r requirements.txt
python src/main.py
```

## 📁 Estrutura do Projeto

```
projeto_final/
├── src/
│   ├── components/          # Componentes React
│   │   ├── ui/             # Componentes UI
│   │   ├── MapComponent.jsx
│   │   ├── PropertyCard.jsx
│   │   ├── SearchForm.jsx
│   │   ├── UploadManager.jsx
│   │   └── WhatsAppButton.jsx
│   ├── App.jsx             # Componente principal
│   └── App.css            # Estilos
├── upload_backend/         # Backend Flask
└── public/                # Arquivos estáticos
```

## 🔧 Configurações Necessárias

### WhatsApp/Kommo Integration
Edite o arquivo `src/components/WhatsAppButton.jsx`:
```javascript
// Substitua pela URL do seu webhook do Kommo
const kommoWebhookUrl = 'SUA_URL_WEBHOOK_KOMMO_AQUI';
```

### Número do WhatsApp
No mesmo arquivo, altere o número:
```javascript
const phoneNumber = '5511999999999'; // Seu número aqui
```

## 🌐 Deploy

O projeto está pronto para deploy. Recomendações:
- Frontend: Vercel, Netlify, ou similar
- Backend: Heroku, Railway, ou VPS

## 📋 Checklist de Funcionalidades

- ✅ Filtro de pesquisa por tipo de propriedade
- ✅ Botão WhatsApp para contato
- ✅ Sistema de upload de imagens/vídeos
- ✅ Mapa funcional
- ✅ Interface totalmente funcional
- ✅ Vitrine vazia sem propriedades de exemplo

## 🛠️ Tecnologias Utilizadas

- **Frontend:** React, Tailwind CSS, Shadcn/UI, Leaflet
- **Backend:** Flask, Python
- **Ícones:** Lucide React
- **Mapas:** Leaflet + OpenStreetMap

## 📞 Suporte

Para dúvidas ou customizações adicionais, entre em contato.

---

**Projeto desenvolvido com ❤️ para AC Imóveis**

