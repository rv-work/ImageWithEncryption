import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Web3ContextProvider } from './context/web3Context.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Web3ContextProvider >
       <App />
    </Web3ContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
