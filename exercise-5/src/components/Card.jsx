import React from 'react'

function Card({props}) {
  return (
    <div className="card">
      <img src={props.img} className="card-image" />
      <div className="card-body">
        <h2 className="card-title">{props.title}</h2>
        <p className="card-text">{props.description}</p>
        <button className="card-button">View</button>
      </div>
    </div>
  )
}

export default Card