import React from 'react';
import './main.css';
import List from './list';
import Genre from './genre';



import { useNavigate } from 'react-router-dom';

function Main() {
    const navigate = useNavigate();


    return (
        <>
            <h1 id='headline'>בנות גילמור</h1>
            <text id='start' onClick={() => navigate('/list')}>
                בואו נתחיל
            </text>
        </>
    );
}

export default Main;