import React from 'react';  
import './page3.css';
import FlipCard from './flipCard';
import kirk1 from "./assets/image/kirk1.png";
import kirk2 from "./assets/image/kirk2.png";    
import kirk3 from "./assets/image/kirk3.png";
import lorelai from "./assets/image/lorelai1.png";
import mishele from "./assets/image/mishele1.png";
import paris from "./assets/image/paris1.png";
import emily from "./assets/image/emily1.png";
import emily2 from "./assets/image/emily2.png";
import richard from "./assets/image/richrd1.png";
import { useNavigate } from 'react-router-dom';
function Page3() {
    const navigate = useNavigate();
    return (
        <>
            <p id='headline-2'>עובדות על הסדרה</p>
            <div id='flip-card-container'>
                <FlipCard
                    BackSide=" לסדרה יש 7 עונות ו-153 פרקים "
                />
                <FlipCard 
                    BackSide=" כל פרק לקח בערך 7-9 ימי צילום"
                />
                <FlipCard 
                    BackSide="הסדרה צולמה באותו הסט של שקרניות קטנות"  
                />
                <FlipCard 
                    BackSide="השחקנית של רורי בכלל לא אוהבת קפה"
                />
                <FlipCard 
                    BackSide="השחקנית של לורללי הייתה צריכה לקחת שיעורים שיעזרו לה לדבר מהר יותר"
                />
                <FlipCard 
                    BackSide="התוכנית שודרה במשך 7 שנים 2000-2007"
                />
            </div>

        <img src={emily2} alt='emily' id='emily2'/>
        <img src={richard} alt='richard' id='richard'/> 
        <img src={emily} alt='emily' id='emily'/>
        <img src={paris} alt='paris' id='paris'/>
        <img src={mishele} alt='mishele' id='mishele'/> 
        <img src={lorelai} alt='lorelai' id='lorelai'/>
        <img src={kirk1} alt='kirk' id='kirk1'/>
        <img src={kirk2} alt='kirk' id='kirk2'/>
        <img src={kirk3} alt='kirk' id='kirk3'/>

            <text id='continue-btn3' onClick={() => navigate('/page4')} >
                בואו נמשיך
            </text>
        </>
    );
};

export default Page3;   