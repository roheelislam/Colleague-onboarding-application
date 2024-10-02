import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import axios from "axios";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import React from "react";
import Onboarding from "../src/components/Onboarding/Onboarding";

// Mock the axios module
vi.mock("axios");

describe("Onboarding Component", () => {
  const mockProgressData = ["11", "12", "21"]; // Example fetched progress data
  const mockUser = { _id: "test_user_id" };

  // Setup localStorage mock
  beforeAll(() => {
    Storage.prototype.getItem = vi.fn(() => JSON.stringify(mockUser));
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("should render Onboarding component correctly", async () => {
    axios.post.mockResolvedValue({
      data: { status: true, progress: mockProgressData },
    });

    render(<Onboarding />);

    expect(screen.getByText("Engineers Onboarding")).toBeInTheDocument();
    expect(screen.getByText("Existing Engineer")).toBeInTheDocument();

    await waitFor(() => expect(axios.post).toHaveBeenCalledTimes(1));
    await waitFor(() =>
      expect(axios.post).toHaveBeenCalledWith("/api/onboarding/fetch", {
        userId: "test_user_id",
      })
    );
  });

  it("should handle API errors gracefully", async () => {
    axios.post.mockRejectedValueOnce(new Error("Network Error"));

    render(<Onboarding />);

    await waitFor(() => {
      expect(
        screen.getAllByText("Engineers Onboarding")[0]
      ).toBeInTheDocument();
    });

    expect(axios.post).toHaveBeenCalledTimes(1);
  });
});
