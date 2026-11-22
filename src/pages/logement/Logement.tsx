import React from "react";
import { useParams, Navigate } from "react-router-dom"; //hook de react-router-dom
import logements from "../../data/logements.json";
import { type CardData } from "../../components/galleryCard/GalleryCard";
import { Collapse } from "../../components/collapse/Collapse";
import "./Logement.scss";

export const Logement:React.FC = () => {
    const { id } = useParams();
    const logement = logements.find((item: CardData) => item.id === id);
    if (!logement) {
        return <Navigate to="/404" replace />
    }
    return (
        <>
         <h1>{logement.title}</h1>
         <div className="logement-collapses">
            <Collapse title="Description" content={logement.description} />
                <Collapse
                    title="Équipements"
                    content={
                        <>
                            {logement.equipments.map((equipment: string) => (
                                <React.Fragment key={equipment}>
                                    {equipment}
                                    <br />
                                </React.Fragment>
                            ))}
                        </>
                    }
                />
        </div>
        </>
    )
}