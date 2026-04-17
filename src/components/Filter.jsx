import React from 'react';
import { Search, Star } from 'lucide-react';

const Filter = ({ titleFilter, ratingFilter, onTitleChange, onRatingChange }) => {
  return (
    <div className="filter-container">
      <div className="filter-input">
        <Search size={20} className="filter-icon" />
        <input
          type="text"
          placeholder="Filter by title..."
          value={titleFilter}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </div>
      <div className="filter-input rating-filter">
        <Star size={20} className="filter-icon" />
        <select
          value={ratingFilter}
          onChange={(e) => onRatingChange(e.target.value)}
        >
          <option value="0">Minimum Rating (All)</option>
          <option value="1">1+ Stars</option>
          <option value="2">2+ Stars</option>
          <option value="3">3+ Stars</option>
          <option value="4">4+ Stars</option>
          <option value="5">5 Stars</option>
        </select>
      </div>
    </div>
  );
};

export default Filter;
