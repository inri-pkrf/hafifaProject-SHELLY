import React, { useState, useEffect, use } from "react";
import "./rory.css";
import rory10 from "./assets/image/rory10.png";
import rory11 from "./assets/image/rory11.png";
import rory12 from "./assets/image/rory12.png";
import rory13 from "./assets/image/rory13.png";
import rory14 from "./assets/image/rory14.png";
import rory15 from "./assets/image/rory15.png";
import rory16 from "./assets/image/rory16.png";
import rory17 from "./assets/image/rory17.png";
import Jess from "./jess";


function Rory() {
  const [visible, setVisible] = useState(true);
  const [showCouple, setShowCouple] = useState(false);
  const [showText, setShowText] = useState(false);
  const [showSecondText, setShowSecondText] = useState(false);
  const [showContinue, setShowContinue] = useState(false);
  const [showJess, setShowJess] = useState(false);  

  const handleClick = () => {
    setVisible(false);   
    setShowCouple(true);
  };

    useEffect(() => {
    if (showCouple) {
      const timer = setTimeout(() => {
        setShowText(true);
      }, 2000); 

      return () => clearTimeout(timer);
    }
  }, [showCouple]);

  useEffect(() => {
    if (showText) {
      const timer = setTimeout(() => {
        setShowSecondText(true);
      }, 3000); 

      return () => clearTimeout(timer);
    }
  }, [showText]);

  useEffect(() => {
    if (showSecondText) {
      const timer = setTimeout(() => {
        setShowContinue(true);
      }, 3000); 
      return () => clearTimeout(timer);
    } }, [showSecondText]);

    if (showJess) {
    return <Jess />;
  }

  return (
    <>
      {visible && (
        <>
          <button id="rory-btn" onClick={handleClick}>
            טוב, בוא את הזוג המהולל
          </button>

          <h1 id="rory-headline">רורי גילמור</h1>
          <p id="rory-text">
            רורי של צ'ילטון, כנראה רורי בתקופה הכי טובה שלה. עם זאת בן זוגה הראשון
            הנקרא על ידי השם- דין נכנס לחיינו. בעיניי ובעיני השפויים שבינינו האכזבה ממנו גדלה
            בכל פרק ופרק.. הוא ההגדרה למה שעולה מהר- נופל מהר. (במקרה שלנו, לא מהר
            מספיק).
          </p>
          <img id="rory10" className="sparkle" src={rory10} alt="rory10" />
          <img id="rory11" src={rory11} alt="rory11" />
          <img id="rory12" src={rory12} alt="rory12" />
          <img id="rory13" src={rory13} alt="rory13" />
        </>
      )}
      {showCouple && (
        <div>
          <h2 id="rory-couple1">רורי ודין</h2>
          <img id="rory14" src={rory14} alt="rory14" />
          <img id="rory15" src={rory15} alt="rory15" />
          <img id="rory16" src={rory16} alt="rory16" />
          <img id="rory17" src={rory17} alt="rory17" />

          
          {showText && (
            <p id="rory-after-text">
             משעמם לכם???
            </p>
          )}

          {showSecondText && (
            <p id="rory-after-second-text">
             יופי, לכולנו
            </p>
          )}
          {showContinue && (
            <button id="rory-continue-btn" onClick={() => setShowJess(true)}>
              יאללה, תמשיכו הלאה
            </button>
          )}
         
        </div>
      )}
    </>
  );
}

export default Rory;

