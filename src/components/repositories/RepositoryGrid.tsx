import type { GitHubRepo } from "./types";
import RepositoryCard from "./RepositoryCard";

type RepositoryGridProps = {
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
};

export default function RepositoryGrid({
  repos,
  loading,
  error,
  onRetry
}: RepositoryGridProps) {
  if (loading) {
    return (
      <ul className="repo-grid" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, index) => (
          <li key={index} className="repo-card skeleton" />
        ))}
      </ul>
    );
  }

  if (error) {
    return (
      <div className="error-state" role="alert">
        <p>{error}</p>
        <p className="error-hint">
          Set GITHUB_TOKEN in .env.local to reduce GitHub API rate-limit errors.
        </p>
        <button type="button" className="retry-button" onClick={onRetry}>
          Retry
        </button>
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <div className="empty-state" role="status">
        <p>No repositories to display on this page.</p>
      </div>
    );
  }

  return (
    <ul className="repo-grid">
      {repos.map(repo => (
        <RepositoryCard key={repo.id} repo={repo} />
      ))}
    </ul>
  );
}
