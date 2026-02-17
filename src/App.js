import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Main from './main';
import List from './list';
import Layout from './Layout';
import Page3 from './page3'; 
import Page4 from './page4'; 
import Rory from './rory';  


import './App.css';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/main" element={<Main />} />
        <Route path="/list" element={<List />} />
        <Route path="/page3" element={<Page3 />} /> 
        <Route path="/page4" element={<Page4 />} />
        <Route path="/rory" element={<Rory />} />
      </Routes>
    </Layout>
  );
}

export default App;
