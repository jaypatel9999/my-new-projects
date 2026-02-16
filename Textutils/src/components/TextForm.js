import React, { useState } from 'react'


export default function (props) {
  const handleUpClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
  }
  
  const handleLoClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
  }
  const handleClearClick = () => {
    let newText = '';
    setText(newText)

  }
  const handleOnChange = (event) => {

    setText(event.target.value)
  }
  const [text, setText] = useState('')

  return (
    <>
      <div className="container">
        <h1 className={`text-${props.mode ==='light'?'dark':'light'}`}>{props.heading}</h1>
        <div className="mb-3">
          <textarea className={`form-control bg-${props.mode} text-${props.mode ==='light'?'dark':'light'}`} value={text} onChange={handleOnChange} id="myBox" rows="9"></textarea>
        </div>
        <button  disabled={text.length===0}   className={`btn btn-primary mx-2 bg-${props.mode} text-${props.mode ==='light'?'dark':'light'}`}  onClick={handleUpClick}>convart to upper case</button>
        <button disabled={text.length===0}  className={`btn btn-primary mx-2 bg-${props.mode} text-${props.mode ==='light'?'dark':'light'}`} onClick={handleLoClick}>convart to lower case</button>
        <button disabled={text.length===0}  className={`btn btn-primary mx-2 bg-${props.mode} text-${props.mode ==='light'?'dark':'light'}`} onClick={handleClearClick}>Clear</button>
      </div>
      <div className={`container text-${props.mode ==='light'?'dark':'light'}`}>
        <h2>Your Text Summary</h2>
        <p>{text.split(/\s+/).filter((e)=>{ return e.length !=0}).length} words   AND  {text.length} characters</p>
        
        <h2>{text.length===0 ? 'nothingtopreview':'preview'}</h2>
        <p>{text}</p>
      </div>
    </>
  )
}
