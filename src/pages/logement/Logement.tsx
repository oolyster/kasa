import React, { useId } from "react";
import { useParams, Navigate } from "react-router-dom"; //hook de react-router-dom
import logements from "../../data/logements.json";
import { type CardData } from "../../components/galleryCard/GalleryCard";
import { Collapse } from "../../components/collapse/Collapse";
import "./Logement.scss";
import { Carrousel } from "../../components/carrousel/Carrousel";

export const Logement:React.FC = () => {
    const { id } = useParams();
    const idEquipment = useId();
    const logement = logements.find((item: CardData) => item.id === id);
    if (!logement) {
        return <Navigate to="/404" replace />
    }
    return (
        <div className="housing-section">
            <Carrousel pictures={logement.pictures} />
            <div className="housing-info">
                <div className='title-and-location'>
                    <h2>{logement.title}</h2>
                    <p>{logement.location}</p>
                </div>
                <div className="tags">
                    {logement.tags.map((tag, index) => (
                        <p key={index}>{tag}</p>
                    ))}
                </div>
                <div className="host-section">
                    <div className="stars-rating">
                        {Array.from({length:5}, (_, index) => (
                            <i key={index} className={`fa-solid fa-star ${index < + logement.rating ? "active-star" : "disabled-star"}`}></i>
                        ))}
                    </div>
                    <div className="host-info">
                        <p>{logement.host.name}</p>
                        <img src={logement.host.picture} alt={logement.host.name} />
                    </div>
                </div>
            </div>
            <div className="collapse-section">
                <Collapse title="Description" content={logement.description} />
                <Collapse
                    title="Équipements"
                    content={logement.equipments.map((equipment: string, index) => (<span key={`${idEquipment}-${index}`}>{equipment}</span>))}
                />
            </div>
        </div>
    )
}