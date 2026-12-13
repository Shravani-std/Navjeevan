import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { UserAuthProvider } from './user/UserAuth'
import { CartProvider } from './user/cart'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <UserAuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </UserAuthProvider>
    </HashRouter>
  </StrictMode>,
)
