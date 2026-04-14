import { useState } from 'react';
import { searchRepos, getUserRepos } from './api/github';
import { useGitHub } from './hooks/useGitHub';
import SearchBar from './components/SearchBar';
import RepoCard from './components/RepoCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

export default function App() {
  const [mode, setMode] = useState('repos');
  const { data, loading, error, execute } = useGitHub();

  const handleSearch = (query) => {
    if (mode === 'repos') execute(searchRepos, query);
    else execute(getUserRepos, query);
  };

  const handleModeChange = (newMode) => setMode(newMode);

  return (
    <div className="app">
      <header className="app__header">
        <h1>🐙 GitHub Explorer</h1>
        <p>Search repositories or explore a user's projects</p>
      </header>

      <main className="app__main">
        <SearchBar onSearch={handleSearch} mode={mode} onModeChange={handleModeChange} />

        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}

        {!loading && !error && data.length > 0 && (
          <div className="repo-grid">
            {data.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        )}

        {!loading && !error && data.length === 0 && (
          <div className="empty-state">
            <p>🔍 Search for repositories or a GitHub user to get started.</p>
          </div>
        )}
      </main>
    </div>
  );
}
