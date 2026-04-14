import { useState } from 'react';

export default function SearchBar({ onSearch, mode, onModeChange }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) onSearch(input.trim());
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-bar__tabs">
        <button type="button" className={mode === 'repos' ? 'active' : ''} onClick={() => onModeChange('repos')}>
          Search Repos
        </button>
        <button type="button" className={mode === 'user' ? 'active' : ''} onClick={() => onModeChange('user')}>
          User Repos
        </button>
      </div>
      <div className="search-bar__input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mode === 'repos' ? 'Search repositories...' : 'Enter GitHub username...'}
        />
        <button type="submit">Search</button>
      </div>
    </form>
  );
}
