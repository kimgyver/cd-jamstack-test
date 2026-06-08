# Jamstack Test: GitHub Repository Listing

Next.js + TypeScript implementation for fetching and displaying GitHub repositories with pagination.

## Stack

- Next.js (App Router)
- React
- TypeScript
- CSS (custom styles)

## Features

- Fetches repositories from GitHub org API with `per_page=10` and `page` query.
- Shows 10 repositories per page.
- Uses classic pagination controls:
  - `First`, `Prev`, numbered pages, `Next`, `Last`
  - page numbers shown in groups of 10 (for example 1-10, 11-20)
- Handles loading, empty, and error states.
- Displays summary text above the repository list and pagination below the list.
- Includes basic accessibility support:
  - semantic sections and headings
  - `aria-live` status updates
  - keyboard-usable controls and links
- Responsive card layout styled to resemble GitHub repository cards.
- Formats updated dates in New Zealand style: `dd/mm/yyyy`.

## Implementation Decisions

- **Pagination UX:** A classic pagination pattern is used for familiarity and faster navigation in review contexts.
- **Infinite Scroll:** Not implemented because the prompt requires simple pagination, and explicit page navigation is usually easier to evaluate in interviews.
- **Unit Tests:**
  - pagination state transitions
  - GitHub API error handling
  - loading and empty state rendering

## API Endpoint

`https://api.github.com/orgs/github/repos?sort=name&per_page=10&page=1`

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env.local` and set your GitHub personal access token (required):

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```bash
GITHUB_TOKEN=your_personal_access_token
```

3. Start dev server:

```bash
npm run dev
```

4. Open:

`http://localhost:3000`

## Build for Production

```bash
npm run build
npm run start
```

## Run Tests

```bash
npm run test
```

## Hosted in Vercel

https://cd-jamstack-test.vercel.app/

## Notes

- This app uses authenticated GitHub API calls through `GITHUB_TOKEN` only.
- If the token is missing or invalid, the repositories endpoint returns an error.
