import React, { useState } from "react";
import './Carrousel.scss';

interface CarrouselProps {
    pictures:string[],
}

export const Carrousel:React.FC<CarrouselProps> = ({pictures}) => {

    const [currentIndexImage, setCurrentIndexImage] = useState(0);

    const nextImage = () => {
        setCurrentIndexImage((currentIndexImage + 1) % pictures.length) // modulo pour avoir la premiere image après avoir cliqué sur la dernière du carrousel
    }
    const prevImage = () => {
        setCurrentIndexImage((currentIndexImage - 1 + pictures.length) % pictures.length) // reverse modulo pour avoir la dernière image après avoir cliqué sur la première image du carrousel
    }

    return (
        <div className="carrousel-frame">
            {pictures.map((imgUrl, index) => (<img src={imgUrl} key={index} alt="Photo descriptive du logement" className={index === currentIndexImage ? "active" : "disabled"} />))}

            {pictures.length > 1 && 
                <>
                    <div className="left-right-arrows">
                        <span onClick={prevImage}><i className="fa-solid fa-chevron-left"></i></span>
                        <span onClick={nextImage}><i className="fa-solid fa-chevron-right"></i></span>
                    </div>
                    <p>{currentIndexImage + 1} / {pictures.length}</p>
                </>
            }

        </div>
    )
}