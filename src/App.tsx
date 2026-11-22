import React from "react"
import './index.scss'
import { Layout } from './components/layout/Layout'
import { Route, Routes } from 'react-router-dom'
import { Home } from './pages/home/Home'
import { About } from './pages/about/About'
import { Logement } from "./pages/logement/Logement"

export const App:React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/card/:id" element={<Logement />} />
      </Routes>
    </Layout>
  )
}
