import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import PaginationControls, { buildPageItems } from "./PaginationControls";

afterEach(() => {
  cleanup();
});

describe("buildPageItems", () => {
  it("returns full range when total pages are small", () => {
    expect(buildPageItems(2, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it("returns page window groups of ten", () => {
    expect(buildPageItems(1, 56)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(buildPageItems(14, 56)).toEqual([
      11, 12, 13, 14, 15, 16, 17, 18, 19, 20
    ]);
  });
});

describe("PaginationControls", () => {
  it("calls handlers when previous/next/page buttons are clicked", () => {
    const onPrev = vi.fn();
    const onNext = vi.fn();
    const onJumpPage = vi.fn();

    render(
      <PaginationControls
        page={3}
        totalPages={10}
        loading={false}
        hasNextPage={true}
        onPrev={onPrev}
        onNext={onNext}
        onJumpPage={onJumpPage}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "First" }));
    fireEvent.click(screen.getByRole("button", { name: "Prev" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "1" }));

    expect(onJumpPage).toHaveBeenCalledWith(1);
    expect(onPrev).toHaveBeenCalledTimes(1);
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("disables next button when hasNextPage is false", () => {
    render(
      <PaginationControls
        page={56}
        totalPages={56}
        loading={false}
        hasNextPage={false}
        onPrev={vi.fn()}
        onNext={vi.fn()}
        onJumpPage={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });
});
