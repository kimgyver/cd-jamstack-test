import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import RepositoryCard from "./RepositoryCard";
import type { GitHubRepo } from "./types";

afterEach(() => {
  cleanup();
});

function createRepo(overrides?: Partial<GitHubRepo>): GitHubRepo {
  return {
    id: 101,
    name: "accessibility-scanner",
    full_name: "github/accessibility-scanner",
    html_url: "https://github.com/github/accessibility-scanner",
    description:
      "Finds potential accessibility gaps, files GitHub issues to track them, and attempts to fix them with Copilot.",
    language: "TypeScript",
    stargazers_count: 310,
    forks_count: 33,
    updated_at: "2026-06-06T00:00:00Z",
    ...overrides
  };
}

describe("RepositoryCard", () => {
  it("renders repository metadata and link", () => {
    const repo = createRepo();

    render(
      <ul>
        <RepositoryCard repo={repo} />
      </ul>
    );

    const link = screen.getByRole("link", { name: repo.name });
    expect(link).toHaveAttribute("href", repo.html_url);
    expect(link).toHaveAttribute("target", "_blank");

    expect(screen.getByText(repo.description as string)).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("Star 310")).toBeInTheDocument();
    expect(screen.getByText("Fork 33")).toBeInTheDocument();
    expect(screen.getByText("Updated 06/06/2026")).toBeInTheDocument();
    expect(
      screen.getByLabelText("Metadata for accessibility-scanner")
    ).toBeInTheDocument();
  });

  it("shows fallback text when optional fields are missing", () => {
    const repo = createRepo({ description: null, language: null });

    render(
      <ul>
        <RepositoryCard repo={repo} />
      </ul>
    );

    expect(screen.getByText("No description available.")).toBeInTheDocument();
    expect(screen.getByText("Unknown")).toBeInTheDocument();
  });
});
