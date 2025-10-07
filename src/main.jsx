import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ProductCard from './ProductCard.jsx'
// import {} from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <ProductCard>
    </ProductCard>
  </StrictMode>,
)
