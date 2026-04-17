import React, { useState } from 'react';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import { PlusCircle } from 'lucide-react';
import './App.css';

const App = () => {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief who steals corporate secrets through the use of dream-sharing technology.",
      posterURL: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1025&ixlib=rb-4.0.3",
      rating: 4.8
    },
    {
      title: "Interstellar",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      posterURL: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1172&ixlib=rb-4.0.3",
      rating: 4.9
    },
    {
      title: "The Dark Knight",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.",
      posterURL: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1170&ixlib=rb-4.0.3",
      rating: 5.0
    }
  ]);

  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('0');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: ''
  });

  const handleAddMovie = (e) => {
    e.preventDefault();
    if (!newMovie.title || !newMovie.description || !newMovie.posterURL || !newMovie.rating) {
      alert("Please fill all fields!");
      return;
    }
    setMovies([...movies, { ...newMovie, rating: parseFloat(newMovie.rating) }]);
    setNewMovie({ title: '', description: '', posterURL: '', rating: '' });
    setShowAddModal(false);
  };

  const filteredMovies = movies.filter(movie => {
    return movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
           movie.rating >= parseFloat(ratingFilter);
  });

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>Ciné<span className="accent">Sphere</span></h1>
          <button className="add-button" onClick={() => setShowAddModal(true)}>
            <PlusCircle size={20} />
            Add Movie
          </button>
        </div>
        <Filter 
          titleFilter={titleFilter} 
          ratingFilter={ratingFilter}
          onTitleChange={setTitleFilter}
          onRatingChange={setRatingFilter}
        />
      </header>

      <main className="app-main">
        <MovieList movies={filteredMovies} />
      </main>

      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Add New Movie</h2>
            <form onSubmit={handleAddMovie}>
              <div className="form-group">
                <label>Title</label>
                <input 
                  type="text" 
                  value={newMovie.title} 
                  onChange={(e) => setNewMovie({...newMovie, title: e.target.value})}
                  placeholder="Enter movie title"
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea 
                  value={newMovie.description} 
                  onChange={(e) => setNewMovie({...newMovie, description: e.target.value})}
                  placeholder="Enter movie description"
                />
              </div>
              <div className="form-group">
                <label>Poster URL</label>
                <input 
                  type="text" 
                  value={newMovie.posterURL} 
                  onChange={(e) => setNewMovie({...newMovie, posterURL: e.target.value})}
                  placeholder="https://image-url.com"
                />
              </div>
              <div className="form-group">
                <label>Rating (1-5)</label>
                <input 
                  type="number" 
                  step="0.1" 
                  min="0" 
                  max="5"
                  value={newMovie.rating} 
                  onChange={(e) => setNewMovie({...newMovie, rating: e.target.value})}
                  placeholder="4.5"
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="submit-btn" >Add Movie</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
