const express = require('express')
const cors = require('cors')
const axios = require('axios')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

const CHEAPSHARK_BASE = 'https://www.cheapshark.com/api/1.0'
const cheapshark = axios.create({
  baseURL: CHEAPSHARK_BASE,
  headers: {
    'User-Agent': 'SavePoint/1.0 (w.thalys07@gmail.com)',
  },
})

// GET /api/deals — lista promoções com filtros opcionais
app.get('/api/deals', async (req, res) => {
  try {
    const {
      storeID,
      upperPrice,
      lowerPrice,
      pageNumber = 0,
      pageSize = 20,
      sortBy = 'DealRating',
      title,
    } = req.query

    const params = { pageNumber, pageSize, sortBy }
    if (storeID) params.storeID = storeID
    if (upperPrice) params.upperPrice = upperPrice
    if (lowerPrice) params.lowerPrice = lowerPrice
    if (title) params.title = title

    const response = await cheapshark.get('/deals', { params })
    res.json(response.data)
  } catch (error) {
    console.error('Erro ao buscar deals:', error.message)
    res.status(500).json({ error: 'Erro ao buscar promoções' })
  }
})

// GET /api/stores — lista as lojas disponíveis
app.get('/api/stores', async (req, res) => {
  try {
    const response = await cheapshark.get('/stores')
    res.json(response.data)
  } catch (error) {
    console.error('Erro ao buscar stores:', error.message)
    res.status(500).json({ error: 'Erro ao buscar lojas' })
  }
})

// GET /api/deals/:id — detalhes de uma promoção específica
app.get('/api/deals/:id', async (req, res) => {
  try {
  const response = await cheapshark.get('/deals', {params: { id: req.params.id },})
    res.json(response.data)
  } catch (error) {
    console.error('Erro ao buscar deal:', error.message)
    res.status(500).json({ error: 'Erro ao buscar promoção' })
  }
})

app.listen(PORT, () => {
  console.log(`✅ Backend rodando em http://localhost:${PORT}`)
})
