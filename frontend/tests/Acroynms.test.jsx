import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import axios from "axios";
import { expect, it, beforeEach, describe, vi } from "vitest";
import Acronyms from "../src/components/Acronyms/Acronyms";
import "@testing-library/jest-dom/vitest";
import React from "react";

vi.mock("axios");

describe("Acronyms Component", () => {
  beforeEach(() => {
    render(<Acronyms />);
  });

  it("renders the Acronyms component", () => {
    expect(screen.getByPlaceholderText(/search.../i)).toBeInTheDocument();
    expect(screen.getByText(/add new\?/i)).toBeInTheDocument();
  });

  it("handles search input and fetches items", async () => {
    // Mocking the API response
    axios.post.mockResolvedValueOnce({
      data: {
        status: true,
        items: [{ title: "Test Acronym", _id: "1" }],
      },
    });

    fireEvent.change(screen.getAllByPlaceholderText(/search.../i)[0], {
      target: { value: "Test" },
    });

    await waitFor(() => {
      expect(screen.getByText(/Test Acronym/i)).toBeInTheDocument();
    });
  });

  it("opens modal for adding a new item", () => {
    fireEvent.click(screen.getAllByText(/add new\?/i)[0]);
    expect(screen.getByPlaceholderText(/title/i)).toBeInTheDocument();
  });

  it("creates a new item", async () => {
    fireEvent.click(screen.getAllByText(/add new\?/i)[0]);

    // Fill out the form
    fireEvent.change(screen.getByPlaceholderText(/title/i), {
      target: { value: "New Acronym" },
    });
    fireEvent.change(screen.getByPlaceholderText(/abbreviations/i), {
      target: { value: "NA" },
    });
    fireEvent.change(screen.getByPlaceholderText(/description/i), {
      target: { value: "Description of new acronym" },
    });

    // Mocking the API response for creation
    axios.post.mockResolvedValueOnce({
      data: { status: true },
    });

    fireEvent.click(screen.getByText(/submit/i));

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith(
        "http://localhost:5000/api/acronym",
        {
          title: "New Acronym",
          abbreviation: "NA",
          description: "Description of new acronym",
        }
      );
    });
  });
});
