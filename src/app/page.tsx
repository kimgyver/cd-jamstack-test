"use client";

import { useEffect, useMemo, useState } from "react";
import PaginationControls from "@/components/repositories/PaginationControls";
import RepositoryGrid from "@/components/repositories/RepositoryGrid";
import type { GitHubRepo } from "@/components/repositories/types";

const PER_PAGE = 10;

type ReposApiResponse = {
  repos?: GitHubRepo[];
  totalPages?: number | null;
  error?: string;
};

export default function HomePage() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const abortController = new AbortController();

    async function fetchRepositories() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/repos?page=${page}&per_page=${PER_PAGE}`,
          {
            signal: abortController.signal
          }
        );
        const data = (await response.json()) as ReposApiResponse;

        if (!response.ok || !data.repos) {
          throw new Error(
            data.error ??
              `Failed to fetch repositories (status: ${response.status})`
          );
        }

        setRepos(data.repos);
        setTotalPages(data.totalPages ?? null);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        const message =
          err instanceof Error ? err.message : "Unknown error occurred";
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    void fetchRepositories();

    return () => {
      abortController.abort();
    };
  }, [page, reloadToken]);

  const hasNextPage =
    totalPages !== null ? page < totalPages : repos.length === PER_PAGE;

  const statusMessage = useMemo(() => {
    if (loading) {
      return "Loading repositories...";
    }
    if (repos.length === 0) {
      return "No repositories found for this page.";
    }
    return `Showing ${repos.length} repositories - page ${page}.`;
  }, [loading, page, repos.length]);

  return (
    <main className="page-wrapper" aria-labelledby="page-title">
      <div className="content-shell">
        <header className="hero">
          <h1 id="page-title">GitHub Repository Listing</h1>
          <p className="hero-description">
            Explore public repositories from the github organization.
          </p>
        </header>

        {!error && (
          <p
            className="status-text summary-text"
            role="status"
            aria-live="polite"
          >
            {statusMessage}
          </p>
        )}

        <section aria-label="Repository results">
          <RepositoryGrid
            repos={repos}
            loading={loading}
            error={error}
            onRetry={() => setReloadToken(value => value + 1)}
          />
        </section>

        <PaginationControls
          page={page}
          totalPages={totalPages}
          loading={loading}
          hasNextPage={hasNextPage}
          onPrev={() => setPage(prev => Math.max(1, prev - 1))}
          onNext={() => setPage(prev => prev + 1)}
          onJumpPage={nextPage => setPage(nextPage)}
        />
      </div>
    </main>
  );
}
