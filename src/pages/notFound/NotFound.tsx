import React from "react";
import { NavLink } from "react-router-dom";
import './NotFound.scss';

export const NotFound:React.FC = () => {
    return (
        <section className="not-found">
            <h1>404</h1>
            <p>Oups! La page que <br />vous demandez n'existe pas.</p>
            <NavLink to="/">Retourner sur la page d'accueil</NavLink>
        </section>
    )
}