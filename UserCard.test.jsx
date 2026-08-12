// UserCard.test.jsx
// Example test suite for a simple React UserCard component.
// Demonstrates frontend QA practices: rendering checks, accessibility checks,
// interaction testing, and responsive/edge-case handling.

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import UserCard from "./UserCard";

describe("UserCard component", () => {
  const mockUser = {
    id: 1,
    name: "Ada Lovelace",
    role: "AI Evaluation Specialist",
    avatarUrl: "/avatars/ada.png",
  };

  test("renders user name and role correctly", () => {
    render(<UserCard user={mockUser} />);
    expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
    expect(screen.getByText("AI Evaluation Specialist")).toBeInTheDocument();
  });

  test("renders avatar image with correct alt text (accessibility check)", () => {
    render(<UserCard user={mockUser} />);
    const avatar = screen.getByRole("img");
    expect(avatar).toHaveAttribute("src", mockUser.avatarUrl);
    expect(avatar).toHaveAttribute("alt", expect.stringContaining("Ada Lovelace"));
  });

  test("falls back gracefully when avatarUrl is missing", () => {
    const userWithoutAvatar = { ...mockUser, avatarUrl: null };
    render(<UserCard user={userWithoutAvatar} />);
    const avatar = screen.getByRole("img");
    // Expect a placeholder image rather than a broken image reference
    expect(avatar).toHaveAttribute("src", expect.stringContaining("placeholder"));
  });

  test("calls onSelect handler when card is clicked", () => {
    const handleSelect = jest.fn();
    render(<UserCard user={mockUser} onSelect={handleSelect} />);
    fireEvent.click(screen.getByTestId("user-card"));
    expect(handleSelect).toHaveBeenCalledWith(mockUser.id);
  });

  test("is keyboard accessible (Enter key triggers selection)", () => {
    const handleSelect = jest.fn();
    render(<UserCard user={mockUser} onSelect={handleSelect} />);
    const card = screen.getByTestId("user-card");
    card.focus();
    fireEvent.keyDown(card, { key: "Enter", code: "Enter" });
    expect(handleSelect).toHaveBeenCalledWith(mockUser.id);
  });

  test("handles long names without breaking layout (edge case)", () => {
    const longNameUser = {
      ...mockUser,
      name: "Bartholomew Alexander Christopherson-Whitfield III",
    };
    render(<UserCard user={longNameUser} />);
    const nameEl = screen.getByText(longNameUser.name);
    expect(nameEl).toBeInTheDocument();
    // In a real visual regression setup, this is where a snapshot/screenshot
    // diff would confirm truncation or wrapping renders correctly.
  });

  test("renders nothing harmful when user prop is undefined (defensive check)", () => {
    // A common real-world bug: component crashes if data hasn't loaded yet.
    const { container } = render(<UserCard user={undefined} />);
    expect(container).toBeTruthy();
  });
});
