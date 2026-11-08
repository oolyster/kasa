import React from "react";
import "./Footer.scss";
import logo from "../../assets/LOGO.png";


export const Footer:React.FC = () => {

    return (
        <footer>
            <img src={logo} alt="logo Kasa" />
            <p>(C)2020 Kasa. All rights reserved</p>
        </footer>
    )
}

