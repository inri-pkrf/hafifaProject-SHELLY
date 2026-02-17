import React from 'react';
import './list.css';
import Genre from './genre';

import { useNavigate } from 'react-router-dom';
function List() {
  const navigate = useNavigate();

    return (
        <>
            <text id='summary'>בנות גילמור עוקבת אחרי לורליי ורורי – אם חד־הורית חדה וקלילה ובת חכמה ושאפתנית – שחיות בעיירה הקטנה והצבעונית סטארס הולו. הסדרה משלבת בין חיי היומיום שלהן, מערכות יחסים מורכבות, אהבה ללימודים, לקפה ולאוכל לא בריא, לבין ההתמודדות עם משפחה עשירה ולחוצה מצד הסבים של רורי.</text>
            <text id='continue-btn' onClick={() => navigate('/page3')} >
                בואו נמשיך
            </text>
            <Genre />
        </>
    )
    
}

export default List;