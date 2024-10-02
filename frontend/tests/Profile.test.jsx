import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import React from "react";
import "@testing-library/jest-dom/vitest";
import Profile from "../src/components/Profile";

describe("Profile Component", () => {
  // Mocking localStorage
  beforeEach(() => {
    localStorage.clear(); // Clear localStorage before each test
  });

  // Test: Component renders without crashing
  it("renders the Profile component title", () => {
    render(<Profile />);
    const titleElement = screen.getByText(/Profile/i);
    expect(titleElement).toBeInTheDocument();
  });

  // Test: Does not display profile information if localStorage is empty
  it("does not display user information when localStorage is empty", () => {
    render(<Profile />);

    // Ensure no user data is displayed
    expect(screen.queryByText("John Doe")).not.toBeInTheDocument();
    expect(screen.queryByText("user1234567")).not.toBeInTheDocument();
  });
});
