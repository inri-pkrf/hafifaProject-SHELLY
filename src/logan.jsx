import React, {useState, useEffect} from "react";
import "./logan.css";
import rory30 from "./assets/image/rory30.png";
import rory31 from "./assets/image/rory31.png";
import rory32 from "./assets/image/rory32.png"; 
import rory33 from "./assets/image/rory33.png";
import rory34 from "./assets/image/rory34.png";
import rory35 from "./assets/image/rory35.png"; 
import rory36 from "./assets/image/rory36.png";
import rory37 from "./assets/image/rory37.png";
import rory38 from "./assets/image/rory38.png";
import rory39 from "./assets/image/rory39.png"; 
import rory40 from "./assets/image/rory40.png";
import 'animate.css';

function Logan() {
    const [showNext, setShowNext] = useState(false);

      useEffect(() => {
          const timer = setTimeout(() => {
            setShowNext(true);
          }, 3000); 
          return () => clearTimeout(timer);
      }, []);

    return(
        <>
        <img id="rory30" src={rory30} alt="rory30" />
        <img id="rory31" src={rory31} alt="rory31" />
        <img id="rory32" src={rory32} alt="rory32" />  
        <img id="rory33" src={rory33} alt="rory33" /> 
        <img id="rory34" src={rory34} alt="rory34" />
        <img id="rory35" src={rory35} alt="rory35" />
        <img id="rory36" src={rory36} alt="rory36" />
        <img id="rory37" src={rory37} alt="rory37" />
        <img id="rory38" src={rory38} alt="rory38" />
        <img id="rory39" src={rory39} alt="rory39" />
        <img id="rory40" src={rory40} alt="rory40" />

        <p id="logan-headline">
            לוגן האנסברגר
        </p>
        <p id="heart1" className="animate__animated animate__tada animate__delay-2s animate__infinite animate__slower">❤️</p>
        <p id="heart2" className="animate__animated animate__tada animate__infinite animate__slower">❤️</p>
        <p id="heart3" className="animate__animated animate__tada animate__delay-2s animate__infinite animate__slower">❤️</p>
        <p id="heart4" className="animate__animated animate__tada animate__delay-3s animate__infinite animate__slower">❤️</p>
        <p id="heart5" className="animate__animated animate__tada animate__infinite animate__slower">❤️</p>
        <p id="heart6" className="animate__animated animate__tada animate__delay-3s animate__infinite animate__slower">❤️</p>
        <p id="heart7" className="animate__animated animate__tada animate__infinite animate__slower">❤️</p>
        <p id="heart8" className="animate__animated animate__tada animate__delay-3s animate__infinite animate__slower">❤️</p>
        
        <p id="logan-headline2" className="animate__animated animate__slideInDown animate__slower">ורורי</p>

        {showNext && (
            <p id="logan-next-btn">
          לוגן המלך
            </p>
        )}

        </>
    )

};

export default Logan;