import React from "react";
import { Banner } from "../../components/banner/Banner";
import bannerImg from "../../assets/Image_source_1.png";
import logements from "../../data/logements.json";
import { GalleryCard, type CardData } from "../../components/galleryCard/GalleryCard";



export const Home:React.FC = () => {
    return (
        <>
            <Banner image={bannerImg} title={<>Chez vous, <br />partout et ailleurs</>} />
            <section className="gallery">
                {logements.map((cardDataParent:CardData)=> (
                    <GalleryCard key={cardDataParent.id} cardData={cardDataParent} />
                ))}
            </section>
        </>
    )
}