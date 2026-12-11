function RepoCard({ repo }) {
    return (
        <div className="repo-card">
            <h3>{repo.name}</h3>
            <p className="repo-description">
                {repo.description || "No description available"}
            </p>
            <div className="repo-details">
                <span>{repo.language || "Unknown"}</span>
                <span>{repo.stargazers_count}</span>
                <span>{repo.forks_count}</span>
            </div>
            <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
            >
                View Repository →
            </a>
        </div>
    );
}

export default RepoCard;