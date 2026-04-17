import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies }) => {
  return (
    <div className="movie-list">
      {movies.length > 0 ? (
        movies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))
      ) : (
        <div className="no-movies">
          <p>No movies found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default MovieList;
