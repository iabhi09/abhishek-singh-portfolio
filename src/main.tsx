import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { initialiseAnalytics } from './analytics'
import './styles.css'

initialiseAnalytics()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>,
)
