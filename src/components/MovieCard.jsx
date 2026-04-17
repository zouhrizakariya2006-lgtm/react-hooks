import React from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const { id, title, description, posterURL, rating } = movie;

  return (
    <Link to={`/movie/${id}`} className="movie-card-link">
      <div className="movie-card">
        <div className="card-image">
          <img src={posterURL} alt={title} onError={(e) => { e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster'; }} />
          <div className="rating-badge">
            <Star className="star-icon" size={16} fill="currentColor" />
            <span>{rating}</span>
          </div>
        </div>
        <div className="card-content">
          <h3>{title}</h3>
          <p className="description">{description}</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
