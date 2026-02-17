
import React from 'react';
import "./flipCard.css";
import paulAnka from "./assets/image/paul-anka.png";

function FlipCard({BackSide}) {
    return(
        <>

            <div className="flip-card">
                <div className="flip-card-inner">
                    <div className="flip-card-front">
                        <img src={paulAnka} alt="Paul Anka" id='flipCard-img' />
                    </div>
                    <div className="flip-card-back">
                        {BackSide}
                    </div>
                </div>
            </div>

     </>
    )
};

export default FlipCard;