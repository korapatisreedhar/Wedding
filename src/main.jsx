import React from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/main.css'
import App from './App.jsx'
import Admin from './Admin.jsx'

const isAdmin = location.pathname.replace(/\/$/, '').endsWith('/admin')
createRoot(document.getElementById('root')).render(isAdmin ? <Admin /> : <App />)
