import React, { useState } from 'react'
import style from './Card.module.css'
import { NavLink } from 'react-router-dom'

const FALLBACK_DOG_IMAGE = 'https://placehold.co/600x400?text=Dog+Image+Not+Available';

const Card = ({id, name, image, weight, height, life_span}) => {
  const [ showDetails, setShowDetails ] = useState(false);
  const toogleDetails = () =>{
    setShowDetails(!showDetails);
  }
  return (
    <div className={`${style.card} ${showDetails ? style.showDetails : ''}`} onMouseEnter={toogleDetails} onMouseLeave={toogleDetails}>
        
        <NavLink to={`/detail/${id}`}>
        <img
          src={image || FALLBACK_DOG_IMAGE}
          alt={name}
          className={style.imgCard}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = FALLBACK_DOG_IMAGE;
          }}
        />
        </NavLink>
        <NavLink to={`/detail/${id}`} className={style.details}>
          <p className={style.titleDetail}>{name}</p>
          <p>Weight {weight}</p>
          <p>Height {height}</p>
          <p>LifeSpan: {life_span}</p>
        
        </NavLink>
    </div>
  )
}

export default Card