import React from 'react';
import aboutImg from "../../assets/Image_source_2.png";
import { Banner } from '../../components/banner/Banner';
import aboutContent from '../../data/string.json';
import { Collapse } from '../../components/collapse/Collapse';
import "./About.scss"


export const About:React.FC = () => {
  return (
    <div>
        <Banner image={aboutImg} />
        <div className='content'>
            {Object.entries(aboutContent).map(([title, content])=> (
                <Collapse key={title} title={title} content={content} />
            ))
            }
        </div>
    </div>
  )
}