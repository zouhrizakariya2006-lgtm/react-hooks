import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import MovieDetails from './components/MovieDetails';
import { PlusCircle } from 'lucide-react';
import './App.css';

const App = () => {
  const [movies, setMovies] = useState([
    {
      id: "1",
      title: "Inception",
      description: "A thief who steals corporate secrets through the use of dream-sharing technology. He is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project and his team to disaster.",
      posterURL: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1025&ixlib=rb-4.0.3",
      rating: 4.8,
      trailerURL: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
      id: "2",
      title: "Interstellar",
      description: "When Earth becomes uninhabitable, a former NASA pilot is tasked with leading a mission through a wormhole to find a new home for humanity. A journey across space and time that challenges the limits of human endurance.",
      posterURL: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1172&ixlib=rb-4.0.3",
      rating: 4.9,
      trailerURL: "https://www.youtube.com/embed/zSWdZVtXT7E"
    },
    {
      id: "3",
      title: "The Dark Knight",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      posterURL: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1170&ixlib=rb-4.0.3",
      rating: 5.0,
      trailerURL: "https://www.youtube.com/embed/EXeTwQWrcwY"
    }
  ]);

  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('0');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: '',
    trailerURL: ''
  });

  const handleAddMovie = (e) => {
    e.preventDefault();
    if (!newMovie.title || !newMovie.description || !newMovie.posterURL || !newMovie.rating || !newMovie.trailerURL) {
      alert("Please fill all fields!");
      return;
    }
    const movieWithId = {
      ...newMovie,
      id: Math.random().toString(36).substr(2, 9),
      rating: parseFloat(newMovie.rating)
    };
    setMovies([...movies, movieWithId]);
    setNewMovie({ title: '', description: '', posterURL: '', rating: '', trailerURL: '' });
    setShowAddModal(false);
  };

  const filteredMovies = movies.filter(movie => {
    return movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
           movie.rating >= parseFloat(ratingFilter);
  });

  const HomePage = () => (
    <>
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
    </>
  );

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
        </Routes>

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
                  <label>Trailer URL (Embed Link)</label>
                  <input 
                    type="text" 
                    value={newMovie.trailerURL} 
                    onChange={(e) => setNewMovie({...newMovie, trailerURL: e.target.value})}
                    placeholder="https://www.youtube.com/embed/..."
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
    </Router>
  );
};

export default App;
