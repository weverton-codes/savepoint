# 🎮 SavePoint

> Agregador de promoções de jogos em tempo real com conversão de moedas e filtros avançados.

![SavePoint](https://img.shields.io/badge/SavePoint-v1.0-green?style=for-the-badge&logo=gamepad)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38BDF8?style=for-the-badge&logo=tailwindcss)

---

## 📌 Sobre o projeto

O **SavePoint** é uma aplicação fullstack que agrega promoções de jogos para PC em tempo real, buscando dados de múltiplas lojas como Steam, Epic Games Store, GOG, GreenManGaming e outras.

O nome é uma referência ao clássico "ponto de salvamento" dos jogos — mas aqui, você salva dinheiro! 💰

---

## ✨ Funcionalidades

- 🔍 Busca de jogos por nome
- 🏪 Filtro por loja (Steam, Epic, GOG e mais)
- 💲 Conversão de preços em tempo real (USD, BRL, EUR, GBP)
- 📊 Ordenação por melhor oferta, menor preço, maior desconto e avaliação
- 🏷️ Badge de desconto em cada card
- 🖼️ Logo e nome da loja em cada promoção
- ⭐ Avaliação Steam exibida nos cards

---

## 🛠️ Tecnologias

**Frontend**
- React 18
- Vite
- TailwindCSS
- Context API (gerenciamento de moeda)

**Backend**
- Node.js
- Express
- Axios

**API Externa**
- [CheapShark API](https://www.cheapshark.com/api) — dados de promoções em tempo real

---

## 🚀 Como rodar localmente

### Pré-requisitos
- Node.js 18+
- Git

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Servidor rodando em `http://localhost:3001`

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

App rodando em `http://localhost:5173`

---

## 📁 Estrutura do projeto

```
savepoint/
├── backend/
│   ├── server.js        # Servidor Express + rotas
│   ├── package.json
│   └── .env.example
└── frontend/
    └── src/
        ├── components/  # DealCard, CurrencySelector
        ├── context/     # CurrencyContext
        ├── pages/       # Home
        └── services/    # api.js, currency.js
```

---

## 🌐 Deploy

- **Frontend:** Vercel
- **Backend:** Railway

---

## 👨‍💻 Autor

Desenvolvido por [weverton-codes](https://github.com/weverton-codes)

---

## 📄 Créditos

Dados de preços fornecidos pela [CheapShark API](https://www.cheapshark.com)
