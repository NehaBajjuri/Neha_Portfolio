import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { experience, profile } from "./data/profile";
import { projects } from "./data/projects";

beforeEach(() => {
  window.scrollTo = jest.fn();
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
});

const openAt = (path) => {
  window.history.pushState({}, "", path);
  render(<App />);
};

test("home page shows the headline, both jobs and contact details", () => {
  openAt("/");
  expect(screen.getByRole("heading", { level: 1, name: profile.headline })).toBeInTheDocument();
  experience.forEach(({ company }) =>
    expect(screen.getByRole("heading", { name: company })).toBeInTheDocument()
  );
  const footer = screen.getByRole("contentinfo");
  expect(within(footer).getByRole("link", { name: profile.email })).toHaveAttribute("href", `mailto:${profile.email}`);
});

test("navigation opens the projects page with every project", () => {
  openAt("/");
  const nav = screen.getByRole("navigation", { name: "Main" });
  userEvent.click(within(nav).getByRole("link", { name: "Projects" }));
  expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();
  projects.forEach(({ title }) =>
    expect(screen.getByRole("heading", { level: 3, name: title })).toBeInTheDocument()
  );
  expect(document.title).toBe("Projects | Neha Bajjuri");
});

test("menu button reports whether the menu is open and closes on Escape", () => {
  openAt("/about");
  const button = screen.getByRole("button", { name: "Menu" });
  expect(button).toHaveAttribute("aria-expanded", "false");
  userEvent.click(button);
  expect(button).toHaveAttribute("aria-expanded", "true");
  userEvent.keyboard("{esc}");
  expect(button).toHaveAttribute("aria-expanded", "false");
});

test("unknown addresses go to the home page", () => {
  openAt("/nothing-here");
  expect(screen.getByRole("heading", { level: 1, name: profile.headline })).toBeInTheDocument();
});
