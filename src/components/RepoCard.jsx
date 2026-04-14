export default function RepoCard({ repo }) {
  return (
    <a className="repo-card" href={repo.html_url} target="_blank" rel="noreferrer">
      <div className="repo-card__header">
        <img src={repo.owner.avatar_url} alt={repo.owner.login} />
        <span className="repo-card__owner">{repo.owner.login}</span>
      </div>
      <h3>{repo.name}</h3>
      <p>{repo.description || 'No description provided.'}</p>
      <div className="repo-card__footer">
        <span>⭐ {repo.stargazers_count.toLocaleString()}</span>
        <span>🍴 {repo.forks_count.toLocaleString()}</span>
        {repo.language && <span className="lang">{repo.language}</span>}
      </div>
    </a>
  );
}
