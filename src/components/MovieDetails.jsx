import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';

const MovieDetails = ({ movies }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return (
      <div className="not-found">
        <h2>Movie not found</h2>
        <button onClick={() => navigate('/')} className="back-button">
          <ArrowLeft size={20} /> Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="movie-details-container">
      <button onClick={() => navigate('/')} className="back-button">
        <ArrowLeft size={20} /> Back to Home
      </button>

      <div className="details-layout">
        <div className="trailer-section">
          <iframe
            width="100%"
            height="450"
            src={movie.trailerURL}
            title={`${movie.title} Trailer`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="trailer-iframe"
          ></iframe>
        </div>

        <div className="info-section">
          <div className="title-rating">
            <h2>{movie.title}</h2>
            <div className="rating-badge large">
              <Star size={20} fill="currentColor" />
              <span>{movie.rating}</span>
            </div>
          </div>
          <p className="full-description">{movie.description}</p>
          
          <div className="meta-info">
            <div className="meta-item">
              <span className="label">Category:</span>
              <span className="value">Sci-Fi / Action</span>
            </div>
            <div className="meta-item">
              <span className="label">Language:</span>
              <span className="value">English</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
