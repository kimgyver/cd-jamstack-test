export function parseLastPage(linkHeader: string | null): number | null {
  if (!linkHeader) {
    return null;
  }

  const segments = linkHeader.split(",");
  const lastSegment = segments.find(segment => segment.includes('rel="last"'));

  if (!lastSegment) {
    return null;
  }

  const pageMatch = lastSegment.match(/[?&]page=(\d+)/);
  if (!pageMatch) {
    return null;
  }

  return Number(pageMatch[1]);
}

export function formatUpdatedDate(isoDate: string): string {
  const date = new Date(isoDate);
  return date.toLocaleDateString("en-NZ", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "UTC"
  });
}
