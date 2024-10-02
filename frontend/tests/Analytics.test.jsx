import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import axios from "axios";
import Analytics from "../src/components/Analytics";
import React from "react";
import "@testing-library/jest-dom/vitest";

// Mocking axios
vi.mock("axios");

// Mocking the child components
vi.mock("./Analytics/RadialBarChart", () => ({
  __esModule: true,
  default: () => <div>RadialBarChart Component</div>,
}));

vi.mock("./Analytics/WorkingFormat", () => ({
  __esModule: true,
  default: () => <div>WorkingFormat Component</div>,
}));

describe("Analytics Component", () => {
  // Mocking localStorage
  beforeEach(() => {
    localStorage.setItem(
      "user",
      JSON.stringify({
        _id: "user123",
        skills: [
          { name: "JavaScript", value: 8 },
          { name: "React", value: 9 },
        ],
      })
    );
  });

  afterEach(() => {
    localStorage.clear();
  });

  // Test: Component renders without crashing
  it("renders the Analytics component", () => {
    render(<Analytics />);
    const titleElement = screen.getByText(/Insight Analytics/i);
    expect(titleElement).toBeInTheDocument();
  });

  // Test: Skills section should render based on localStorage data
  it("displays the skills data from localStorage", () => {
    render(<Analytics />);

    const skillElement1 = screen.getAllByText("JavaScript");
    const skillElement2 = screen.getAllByText("React");

    expect(skillElement1[0]).toBeInTheDocument();
    expect(skillElement2[0]).toBeInTheDocument();
  });
});
