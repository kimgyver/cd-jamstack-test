import type { GitHubRepo } from "./types";
import { formatUpdatedDate } from "./utils";

type RepositoryCardProps = {
  repo: GitHubRepo;
};

export default function RepositoryCard({ repo }: RepositoryCardProps) {
  return (
    <li className="repo-card">
      <h2 className="repo-name">
        <a href={repo.html_url} target="_blank" rel="noreferrer">
          {repo.name}
        </a>
      </h2>
      <p className="repo-description">
        {repo.description ?? "No description available."}
      </p>
      <div className="repo-meta" aria-label={`Metadata for ${repo.name}`}>
        <span>{repo.language ?? "Unknown"}</span>
        <span>Star {repo.stargazers_count}</span>
        <span>Fork {repo.forks_count}</span>
        <span>Updated {formatUpdatedDate(repo.updated_at)}</span>
      </div>
    </li>
  );
}
