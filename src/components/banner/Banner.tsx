import React from "react";
import "./Banner.scss"; 

interface BannerProps {
    image:string,
    title?:string
}

export const Banner:React.FC<BannerProps> = ({image, title}) => {
    return (
        <section className="banner" style={{backgroundImage:`url(${image})`}}>
            {title && <h1>{title}</h1>}
        </section>
    )
}