import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './lib/ThemeContext'
import { BookProvider } from './lib/BookContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <BookProvider>
        <App />
      </BookProvider>
    </ThemeProvider>
  </StrictMode>,
)
