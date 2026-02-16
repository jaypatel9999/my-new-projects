import React from 'react'
import propTypes from 'prop-types'
import { Link } from 'react-router'


export default function Nevbar(props) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode} `}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">{props.title}</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/Text">home Text</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/About">{props.aboutText}</Link>
            </li>

          </ul>
          <form className="d-flex" role="search">
            <input className={`form-control me-2 bg-${props.mode}`} type="search" vaue="erch" older="Search" aria-label="Search" />
            <button className={`btn btn-outline-success text-${props.mode === 'dark' ? 'light' : 'dark'}`} type="submit">Search</button>
          </form>
          {/* <div className={`form-check form-switch mx-5 text-${props.mode === 'dark'?'light':'dark'}`}>
            <input className="form-check-input"onClick={props.toggle} type="checkbox" role="switch" id="switchCheckDefault" />
            <label className="form-check-label" htmlFor="switchCheckDefault">{props.mode === 'dark'?'Light':'Dark'} mode</label>
          </div> */}
          <div className='d-flex'>
            <div className='rounded bg-primary mx-2  border h-2 w-2' onClick={() => { props.toggle("primary") }} style={{ height: '30px', width: '30px' }}></div>
            <div className='rounded bg-success mx-2 border h-2 w-2' onClick={() => { props.toggle("success") }} style={{ height: '30px', width: '30px' }}></div>
            <div className='rounded bg-danger mx-2 h-2 border w-2' onClick={() => { props.toggle("danger") }} style={{ height: '30px', width: '30px' }}></div>
            <div className='rounded bg-warning mx-2 border h-2 w-2' onClick={() => { props.toggle("warning") }} style={{ height: '30px', width: '30px' }}></div>
            <div className='rounded bg-dark mx-2 border h-2 w-2' onClick={() => { props.toggle("dark") }} style={{ height: '30px', width: '30px' }}></div>
            <div className='rounded bg-light border mx-2 h-2 w-2' onClick={() => { props.toggle("light") }} style={{ height: '30px', width: '30px' }}></div>
          </div>
        </div>
      </div>
    </nav>
  )
}
Nevbar.propTypes = {
  title: propTypes.string.isRequired,
  aboutText: propTypes.string
}
Nevbar.defaultProps = {
  titel: 'its default title'
};
