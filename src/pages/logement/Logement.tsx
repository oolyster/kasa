import React from "react";
import { useParams } from "react-router-dom"; //hook de react-router-dom
import logements from "../../data/logements.json";
import { type CardData } from "../../components/galleryCard/GalleryCard";

export const Logement:React.FC = () => {
    const { id } = useParams();
    const logement = logements.find((item: CardData) => item.id === id);
    return (
        <>
         <h1>{logement?.title}</h1>
        </>
    )
}