import { NextRequest, NextResponse } from "next/server";
import type { GitHubRepo } from "@/components/repositories/types";
import { parseLastPage } from "@/components/repositories/utils";

const ORG_NAME = "github";
const DEFAULT_PER_PAGE = 10;

function toPositiveInt(value: string | null, fallback: number): number {
  if (!value) {
    return fallback;
  }

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) {
    return fallback;
  }

  return parsed;
}

function buildErrorMessage(
  status: number,
  resetAtEpoch: string | null
): string {
  if (status === 403) {
    if (resetAtEpoch) {
      const resetDate = new Date(Number(resetAtEpoch) * 1000);
      return `GitHub API rate limit reached. Try again after ${resetDate.toLocaleString()}.`;
    }
    return "GitHub API rate limit reached. Add GITHUB_TOKEN or try again later.";
  }

  return `Failed to fetch repositories (status: ${status})`;
}

export async function GET(request: NextRequest) {
  const page = toPositiveInt(request.nextUrl.searchParams.get("page"), 1);
  const perPage = toPositiveInt(
    request.nextUrl.searchParams.get("per_page"),
    DEFAULT_PER_PAGE
  );
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    return NextResponse.json(
      {
        error:
          "GITHUB_TOKEN is missing. Add GITHUB_TOKEN to .env.local and restart the server."
      },
      { status: 500 }
    );
  }

  const response = await fetch(
    `https://api.github.com/orgs/${ORG_NAME}/repos?sort=name&per_page=${perPage}&page=${page}`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "jamstack-test-app",
        Authorization: `Bearer ${token}`
      },
      next: { revalidate: 300 }
    }
  );

  if (!response.ok) {
    return NextResponse.json(
      {
        error: buildErrorMessage(
          response.status,
          response.headers.get("x-ratelimit-reset")
        )
      },
      { status: response.status }
    );
  }

  const repos = (await response.json()) as GitHubRepo[];
  const totalPages = parseLastPage(response.headers.get("link"));

  return NextResponse.json({
    repos,
    totalPages: totalPages ?? (page === 1 && repos.length < perPage ? 1 : null)
  });
}
