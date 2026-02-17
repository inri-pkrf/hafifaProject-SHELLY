import React, { useState } from "react";
import './page4.css';
import love1 from "./assets/image/love1.png";
import love2 from "./assets/image/love2.png";
import love3 from "./assets/image/love3.png";   
import love4 from "./assets/image/love4.png";
import love5 from "./assets/image/love5.png";
import love6 from "./assets/image/love6.png";   
import love7 from "./assets/image/love7.png"; 
import cupid from "./assets/image/cupid.png";
import lips from "./assets/image/lips.png";  
import lorelai3 from "./assets/image/lorelai3.png";
import rory4 from "./assets/image/rory4.png";

import { useNavigate } from 'react-router-dom';

function Page4() {
    const navigate = useNavigate();
    const [visibleImages, setVisibleImages] = useState([]);
    const [fade, setFade] = useState(false);
    const [showIntro, setShowIntro] = useState(true); 
    const [showFinalText, setShowFinalText] = useState(false);

  const handleClick = () => {
    setFade(true);
    setTimeout(() => {
      setShowIntro(false);

      const imageIds = [
        "love1", "love2", "love3", "love4",
        "love5", "love6", "love7", "cupid", "lips", "lorelai3", "rory4"
      ];

      imageIds.forEach((id, index) => {
        setTimeout(() => {
          setVisibleImages((prev) => [...prev, id]);

          if (index === imageIds.length - 1) {
            setTimeout(() => {
              setShowFinalText(true);
            }, 300); 
          }
        }, index * 300);
      });
    }, 600);
  };

  return (
    <>
      {showIntro && (
        <>
          <p
            id="what-btn"
            onClick={handleClick}
            className={`fade-button ${fade ? "fade-out" : ""}`}
          >
            אוקיי... מה את רוצה בדיוק שאני אעשה עם זה??
          </p>

          <p
            id="page4-starter"
            className={`fade-text ${fade ? "fade-out" : ""}`}
          >
            במהלך הסדרה לרורי וללורליי היו מספר בני זוג (לרוב לא במקביל) ויש ממש דילמה בין כל הצופים של הסדרה לגבי מי הבן זוג הטוב ביותר לכל אחת מבנות גילמור...
          </p>
        </>
      )}

      {visibleImages.includes("love1") && <img src={love1} alt="love1" id="love1" className="fade-in" />}
      {visibleImages.includes("love2") && <img src={love2} alt="love2" id="love2" className="fade-in" />}
      {visibleImages.includes("love3") && <img src={love3} alt="love3" id="love3" className="fade-in" />}
      {visibleImages.includes("love4") && <img src={love4} alt="love4" id="love4" className="fade-in" />}
      {visibleImages.includes("love5") && <img src={love5} alt="love5" id="love5" className="fade-in" />}
      {visibleImages.includes("love6") && <img src={love6} alt="love6" id="love6" className="fade-in" />}
      {visibleImages.includes("love7") && <img src={love7} alt="love7" id="love7" className="fade-in" />}
      {visibleImages.includes("cupid") && <img src={cupid} alt="cupid" id="cupid" className="fade-in" />}
      {visibleImages.includes("lips") && <img src={lips} alt="lips" id="lips" className="fade-in" />} 
      {visibleImages.includes("lorelai3") && <img src={lorelai3} alt="lorelai3" id="lorelai3" className="fade-in" onClick={() => navigate('/lorelai')}/>}
      {visibleImages.includes("rory4") && <img src={rory4} alt="rory4" id="rory4" className="fade-in" onClick={() => navigate('/rory')}/>}

      {showFinalText && (
        <p className="final-text fade-in" id="choose">
            תבחרו במי להתחיל
        </p>
      )}
    </>
  );
}

export default Page4;

