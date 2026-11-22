import React, { useState } from "react";
import './Carrousel.scss';
import logements from "../../data/logements.json";
import type { CardData } from "../galleryCard/GalleryCard";

/*
"pictures": [
			"https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-1-1.jpg",
			"https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-1-2.jpg",
			"https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-1-3.jpg",
			"https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-1-4.jpg",
			"https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-1-5.jpg",
			"https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/accommodation-1-6.jpg"
		],

        */

interface CarrouselProps {
    id?:string,
}

export const Carrousel:React.FC<CarrouselProps> = ({id}) => {
    
    const images = (logements as CardData[]).find(card => card.id === id)?.pictures || [];
    const [currentIndexImage, setCurrentIndexImage] = useState(0);

    const nextImage = () => {
        setCurrentIndexImage((currentIndexImage + 1) % images.length) // modulo pour avoir la premiere image après avoir cliqué sur la dernière du carrousel
    }
    const prevImage = () => {
        setCurrentIndexImage((currentIndexImage - 1 + images.length) % images.length) // reverse modulo pour avoir la dernière image après avoir cliqué sur la première image du carrousel
    }

    return (
        <div className="carrousel-frame">
            {images.map((imgUrl, index) => (<img src={imgUrl} key={index} alt="Photo descriptive du logement" className={index === currentIndexImage ? "active" : "disabled"} />))}

            {images.length > 1 && 
                <>
                    <div className="left-right-arrows">
                        <span onClick={prevImage}><i className="fa-solid fa-chevron-left"></i></span>
                        <span onClick={nextImage}><i className="fa-solid fa-chevron-right"></i></span>
                    </div>
                    <p>{currentIndexImage + 1} / {images.length}</p>
                </>
            }

        </div>
    )
}