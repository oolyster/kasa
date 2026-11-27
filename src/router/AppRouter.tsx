import React from "react";
import { Route, Routes } from 'react-router-dom';
import { Home } from '../pages/home/Home';
import { About } from '../pages/about/About';
import { Logement } from "../pages/logement/Logement";
import { NotFound } from "../pages/notFound/NotFound";

export const AppRouter:React.FC = () => {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/card/:id" element={<Logement />} />
        <Route path="*" element={<NotFound />} />
    </Routes>
  )
}