import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './Redux/store.js'
import { UseStateContextProvider } from './Context/StateContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    <BrowserRouter>
    <UseStateContextProvider>
    
    <App />
    </UseStateContextProvider>
    </BrowserRouter>
    </Provider>
  </StrictMode>,
)
