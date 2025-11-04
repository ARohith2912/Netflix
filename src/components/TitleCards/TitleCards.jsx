import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import { Link } from 'react-router-dom'

const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([])
  const cardsRef = useRef()

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization:
        'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3Y2Q1MTQ4Y2U4OTMwYjc1OTgzMjkwY2M4ZGMzNmU2YSIsIm5iZiI6MTc2MTgwMDY2Mi43OTgsInN1YiI6IjY5MDJmMWQ2N2FkZmUzZjhhNWVhYjkzMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.JS3AG57Bc4egjybOx-oHqZrCqTnPuuBItgw3QogpP8g',
    },
  }

  const handleWheel = (event) => {
    event.preventDefault()
    cardsRef.current.scrollLeft += event.deltaY
  }

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${
        category ? category : 'now_playing'
      }?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results || []))
      .catch((err) => console.error(err))

    const ref = cardsRef.current
    if (ref) {
      ref.addEventListener('wheel', handleWheel)
    }

    return () => {
      if (ref) ref.removeEventListener('wheel', handleWheel)
    }
  }, [category])

  return (
    <div className='titlecards'>
      <h2>{title ? title : 'Popular on Netflix'}</h2>
      <div className='card-list' ref={cardsRef}>
        { apiData.map((card, index) => {
          return <Link to={`/player/${card.id}`} className='card' key={index}>
            <img
              src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}
              alt={card.original_title}
            />
            <p>{card.original_title}</p>
          </Link>
})}
      </div>
    </div>
  )
}

export default TitleCards
