import React, { useState } from 'react';
import './App.css';
import Nevbar from './components/Nevbar';
import TextForm from './components/TextForm';
import About from './components/About';

import {
  BrowserRouter as Router,
  Routes,
  Link,
  
  Route
} from "react-router-dom";

function App() {

  const [mode, setMode] = useState('light');
  function rem (){
    document.body.classList.remove('bg-danger');
    document.body.classList.remove('bg-success');
    document.body.classList.remove('bg-primary');
    document.body.classList.remove('bg-warning');
    document.body.classList.remove('bg-dark');
    document.body.classList.remove('bg-light');
  };

  const toggle = (cls) => {
    rem();
    document.body.classList.add("bg-"+cls)
    // if (mode === 'light') {
    //   setMode('dark');
    //   document.body.style.backgroundColor = '#292b2dff';
    // } else {
    //   setMode('light');
    //   document.body.style.backgroundColor = '#d3e0eeff';
    // }
  };

  return (
    <Router>

      <Nevbar title="textutil" aboutText="about" mode={mode} toggle={toggle} />

      <div className="container my-5">
        <Routes>

          <Route
            path="/Text"
            element={<TextForm heading="Enter text for analysis" mode={mode} />}
          />

          <Route
            path="/about"
            element={<About mode={mode} />}
          />

        </Routes>
      </div>

    </Router>
  );
}

export default App;
