import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Home from "../src/pages/Home";
import React from "react";
import "@testing-library/jest-dom/vitest";

import { BrowserRouter } from "react-router-dom";

describe("Home Component", () => {
  const setup = () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );
  };

  it("renders the home component with the logo and logout button", () => {
    setup();
    expect(screen.getByText(/Colleague Onboarding /i)).toBeInTheDocument();
    expect(screen.getByText(/Log Out/i)).toBeInTheDocument();
  });

  it("renders the Home", async () => {
    setup();
    const homeButton = await screen.findAllByText("Home");

    expect(homeButton[0]).toBeInTheDocument();
  });
});
