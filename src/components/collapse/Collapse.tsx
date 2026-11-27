import "./Collapse.scss"
import React, { useState, type ReactNode } from 'react'

interface CollapseProps {
    title:string,
    content:ReactNode
}


export const Collapse:React.FC<CollapseProps> = ({title, content}) => {
  
    const [isActive, setIsActive] = useState(false);

    const toggleCollapse = () => {
        setIsActive(!isActive);
        
    }

    return (
    <div className={`collapse-element ${isActive ? "active" : ""}`}>
        <h3>
            { title } <i className="fa-solid fa-chevron-up" onClick={toggleCollapse}></i>
        </h3>
        <div className="collapse-content">
            <div>
                <p>{ content }</p>
            </div>
        </div>
    </div>
  )
}
