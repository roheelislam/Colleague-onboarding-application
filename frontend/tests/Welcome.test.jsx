import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Welcome from "../src/components/Welcome";
import React from "react";
import "@testing-library/jest-dom/vitest";

describe("Welcome Component", () => {
  // Test case 1: Renders component
  it("renders Welcome component without crashing", () => {
    render(<Welcome />);

    const welcomeElement = screen.getByText(
      "Welcome to Colleague Onboarding Application"
    );
    expect(welcomeElement).toBeInTheDocument();
  });

  // Test case 3: Ensures card links are correct
  it("ensures all cards have correct links", () => {
    render(<Welcome />);
    const links = screen.getAllByRole("link");
    expect(links[0]).toHaveAttribute("href", "https://github.com/");
    expect(links[1]).toHaveAttribute("href", "https://aws.amazon.com/");
    expect(links[2]).toHaveAttribute("href", "https://azure.microsoft.com/");
    expect(links[3]).toHaveAttribute(
      "href",
      "http://appduv5bef.ibmsl.cloud.test.group:8080/"
    );
    expect(links[4]).toHaveAttribute("href", "https://www.cloudflare.com/");
    expect(links[5]).toHaveAttribute("href", "https://www.docker.com/");
    expect(links[6]).toHaveAttribute("href", "https://www.zegocloud.com/");
    expect(links[7]).toHaveAttribute(
      "href",
      "https://www.ibm.com/products/urbancode"
    );
    expect(links[8]).toHaveAttribute("href", "https://www.cyberark.com/");
  });

  // Test case 4: Ensures images are rendered with correct alt text
  it("ensures all images have correct src and alt attributes", () => {
    render(<Welcome />);
    const images = screen.getAllByRole("img");
    expect(images[0]).toHaveAttribute("alt", "Github Image");
    expect(images[1]).toHaveAttribute("alt", "AWS Image");
    expect(images[2]).toHaveAttribute("alt", "Azure Image");
    expect(images[3]).toHaveAttribute("alt", "Jenkins3 Image");
    expect(images[4]).toHaveAttribute("alt", "Cloudflare Image");
    expect(images[5]).toHaveAttribute("alt", "Docker Image");
    expect(images[6]).toHaveAttribute("alt", "Nexus Image");
    expect(images[7]).toHaveAttribute("alt", "Urbancode Image");
    expect(images[8]).toHaveAttribute("alt", "CyberArk Image");
  });

  // Test case 5: Ensures card descriptions are displayed correctly
  it("displays correct card descriptions", () => {
    render(<Welcome />);
    const descriptionElements = screen.getAllByText(
      /GitHub is a cloud-based platform/i
    );
    expect(descriptionElements[0]).toBeInTheDocument();
    expect(
      screen.getAllByText(/Amazon web service is an online platform/i)[0]
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Azure, also known as Microsoft Azure/i)[0]
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Jenkins is an open-source CI\/CD server/i)[0]
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Cloudflare is a content delivery network/i)[0]
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Docker is an open platform/i)[0]
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Zegocloud is an outstanding software product/i)[0]
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/IBM UrbanCode is a tool that helps automate/i)[0]
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(
        /CyberArk is the utility we use to store passwords/i
      )[0]
    ).toBeInTheDocument();
  });
});
