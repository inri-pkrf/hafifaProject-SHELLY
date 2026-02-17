import React, { useState,} from "react";
import "./jess.css";
import Logan from "./logan";
import rory20 from "./assets/image/rory20.png"; 
import rory21 from "./assets/image/rory21.png";
import rory22 from "./assets/image/rory22.png";
import rory25 from "./assets/image/rory25.png";
import rory27 from "./assets/image/rory27.png";
import rory29 from "./assets/image/rory29.png";

function Jess() {
  const [showFirstPart, setShowFirstPart] = useState(true);
  const images = [rory25, rory27, rory29];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [clickCount, setClickCount] = useState(0);
  const [showLogan, setShowLogan] = useState(false); 

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
    setClickCount((prev) => prev + 1);
  };

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
    setClickCount((prev) => prev + 1);
  };

      if (showLogan) {
      return <Logan />;
    }

  return (
    <>
      {showFirstPart ? (
        <>
          <p id="rory-jess-headline">רורי וג'ס</p>
          <p id="rory-jess-text">
            אין יותר מדי מה להגיד עליהם, זה התחיל מסובך ונגמר מסובך,
            הסיפור שלהם יחסית ארוך - אבל בפועל? הם היו ביחד לאולי 2 שניות ו35 שניות
          </p>

          <img id="rory20" src={rory20} alt="rory20" />
          <img id="rory21" src={rory21} alt="rory21" />
          <img id="rory22" src={rory22} alt="rory22" />

          <p id="rory-jess-text2">
            שתבינו כמה קצת הם היו ביחד שאלו מרבית התמונות שלהם כזוג- זה מאותה הסצנה
          </p>

          <button id="twist-btn" onClick={() => setShowFirstPart(false)}>
            אבללל!! ויש אבל גדול
          </button>
        </>
      ) : (
        <>
          <h2 id="second-headline">
            הם היו ביחד במציאות!! לכמה שנים טובות
          </h2>

          <div className="carousel">
            <button onClick={prevImage} id="carousel-btn">
              עוד משמאל
            </button>

            <img
              src={images[currentIndex]}
              alt="carousel"
              className="carousel-image"
            />

            <button onClick={nextImage} id="carousel-btn">
              עוד מימין
            </button>
          </div>

          {clickCount >= 3 && (
            <p id="after-carousel-btn" onClick={() => setShowLogan(true)}>
              בעיני הגיע הזמן לראות את ה-זוג
            </p>
          )}
        </>
      )}
    </>
  );
}

export default Jess;



