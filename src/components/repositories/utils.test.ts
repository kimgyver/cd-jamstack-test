import { describe, expect, it } from "vitest";
import { formatUpdatedDate, parseLastPage } from "./utils";

describe("parseLastPage", () => {
  it("returns page number from Link header", () => {
    const link =
      '<https://api.github.com/organizations/9919/repos?per_page=10&page=2>; rel="next", <https://api.github.com/organizations/9919/repos?per_page=10&page=56>; rel="last"';

    expect(parseLastPage(link)).toBe(56);
  });

  it("returns null when Link header is missing or does not include last page", () => {
    expect(parseLastPage(null)).toBeNull();
    expect(
      parseLastPage(
        '<https://api.github.com/organizations/9919/repos?per_page=10&page=2>; rel="next"'
      )
    ).toBeNull();
  });
});

describe("formatUpdatedDate", () => {
  it("formats ISO date to NZ-style dd/mm/yyyy", () => {
    expect(formatUpdatedDate("2026-06-06T00:00:00Z")).toBe("06/06/2026");
  });
});
