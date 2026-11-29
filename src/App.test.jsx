import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { expect, test, vi, beforeEach, afterEach } from "vitest";
import { MemoryRouter } from "react-router";
import App from "./App.jsx";

const books = [
  {
    id: "books-01",
    title: "Robot Garden",
    creator: "Mina Reed",
    category: "Science fiction",
    minutes: 240,
    description: "A fictional practice book."
  },
  {
    id: "books-02",
    title: "River Sketches",
    creator: "Leo Park",
    category: "Art",
    minutes: 180,
    description: "A fictional art book."
  }
];

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => books
    })
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function openPage(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

test("loads and displays books", async () => {
  openPage("/books");

  expect(
    screen.getByText("Loading books...")
  ).toBeInTheDocument();

  expect(
    await screen.findByText("Robot Garden")
  ).toBeInTheDocument();

  expect(
    screen.getByText("River Sketches")
  ).toBeInTheDocument();
});

test("searches books using the URL query", async () => {
  openPage("/search?q=robot");

  expect(
    await screen.findByText("Robot Garden")
  ).toBeInTheDocument();

  expect(
    screen.queryByText("River Sketches")
  ).not.toBeInTheDocument();

  expect(
    screen.getByRole("searchbox")
  ).toHaveValue("robot");
});

test("displays the correct book details", async () => {
  openPage("/books/books-01");

  expect(
    await screen.findByRole("heading", {
      name: "Robot Garden"
    })
  ).toBeInTheDocument();

  expect(
    screen.getByText("Author: Mina Reed")
  ).toBeInTheDocument();

  expect(
    screen.getByText("Reading time: 240 minutes")
  ).toBeInTheDocument();
});

test("handles an invalid book ID", async () => {
  openPage("/books/invalid-id");

  expect(
    await screen.findByText("Book not found")
  ).toBeInTheDocument();
});

test("recovers from a failed request using retry", async () => {
  fetch.mockRejectedValueOnce(
    new Error("Unable to load books.")
  );

  openPage("/books");

  expect(
    await screen.findByRole("alert")
  ).toHaveTextContent("Unable to load books.");

  fireEvent.click(
    screen.getByRole("button", { name: "Retry" })
  );

  expect(
    await screen.findByText("Robot Garden")
  ).toBeInTheDocument();
});