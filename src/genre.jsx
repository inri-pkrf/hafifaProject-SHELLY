import React from 'react';
import './genre.css';
import Girls from "./assets/image/girls.png";
import Dean from "./assets/image/dean.png";
import Candle from "./assets/image/candle.png";
import House from "./assets/image/house.png";
import Jess from "./assets/image/jess.png";
import Luke from "./assets/image/luke.png";
import Lukes from "./assets/image/lukes.png";
import Logan from "./assets/image/teamLogan.png";
import suki from "./assets/image/suki.png";


function Genre() {
    return(
        <div>
            <div className='girls-container'>
            <img src={Girls} alt='rory and lorelay' id='girls'/>
            <text className='girls-text'>"oy with the poodles already"</text>
            </div>

            <div className='dean-container'>
            <img src={Dean} alt='dean' class='dean'/>
            <text className='dean-text'>"i love you. -i love the car"</text>
            </div>

            <img src={Candle} alt='candle' id='candle'/>
            <img src={House} alt='house' id='house'/>

            <div className='jess-container'>
            <img src={Jess} alt='jess' id='jess'/>
            <text className='jess-text'>"why did you drop out of Yale?!"</text>
            </div>

            <div className='luke-container'>
            <img src={Luke} alt='luke' id='luke'/>
            <text className='luke-text'>"well if it was in the paper, it must be true"</text>
            </div>

            <img src={Lukes} alt='lukes' id='lukes'/>

            <div className='logen-container'>
            <img src={Logan} alt='logan' id='logan'/>
            <text className='logan-text'>"in omnia paratus"</text>
            </div>

            <img src={suki} alt='suki' id='suki'/>
            
            <h3 dir='rtl' id='headline-2'>למקרה שאתם חיים מתחת לסלע...</h3>
        </div>
    )
}

export default Genre;