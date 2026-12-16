import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { afterEach, beforeEach, expect, test } from "vitest";
import App from "./App";

const renderAt = (path) =>
  render(
    <GoogleOAuthProvider clientId="test">
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </GoogleOAuthProvider>
  );

afterEach(cleanup);

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

test("shows the sign in page", () => {
  renderAt("/");
  expect(screen.getByText(/sign in to your account/i)).toBeInTheDocument();
});

test("sends signed-out visitors from a private page to sign in", () => {
  renderAt("/dashboard");
  expect(screen.getByText(/sign in to your account/i)).toBeInTheDocument();
});

test("does not treat an unverified Google email as signed in", () => {
  sessionStorage.setItem("email_verified", "false");
  renderAt("/");
  expect(screen.getByText(/sign in to your account/i)).toBeInTheDocument();
});
