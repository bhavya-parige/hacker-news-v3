import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import NotFoundPage from "../pages/NotFoundPage";

function renderWithRouter() {
  return render(
    <MemoryRouter>
      <NotFoundPage />
    </MemoryRouter>
  );
}

describe("NotFoundPage", () => {
  it("renders 404 heading", () => {
    renderWithRouter();
    expect(screen.getByText("404")).toBeInTheDocument();
  });

  it("renders page not found message", () => {
    renderWithRouter();
    expect(screen.getByText("Page not found.")).toBeInTheDocument();
  });

  it("renders Go Home link", () => {
    renderWithRouter();
    const link = screen.getByRole("link", { name: /go home/i });
    expect(link).toBeInTheDocument();
  });

  it("link points to home route", () => {
    renderWithRouter();
    const link = screen.getByRole("link", { name: /go home/i });
    expect(link).toHaveAttribute("href", "/");
  });
});