import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";
import SeasonOfBecomingHero from "./assets/images/Tiffany-playing-bowls.png";

test("renders homepage hero heading", () => {
  render(<App />);
  const headingElement = screen.getByRole("heading", {
    name: /let's come alive/i,
  });
  expect(headingElement).toBeInTheDocument();
});

test("renders the Season of Becoming direct route and its SEO and interest links", () => {
  const scrollTo = jest.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.pushState({}, "", "/season-of-becoming");
  try {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "Season of Becoming Support Group" })
    ).toBeInTheDocument();
    const tagline = screen.getByText(
      "Navigating ADHD Through Perimenopause and Menopause"
    );
    expect(tagline.parentElement).toHaveClass("season-of-becoming-hero");
    expect(tagline.parentElement).toHaveStyle({
      backgroundImage: `url(${SeasonOfBecomingHero})`,
    });
    expect(
      screen.getByText(
        /not group psychotherapy or individualized mental health treatment/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(/February 24 – April 14, 2027/)
    ).toBeInTheDocument();
    expect(screen.getByText(/Tiffany Cook-King, LMSW/)).toBeInTheDocument();
    expect(screen.getByText(/Tiffany Luke, LPC/)).toBeInTheDocument();
    expect(
      screen.getByText(/does not guarantee enrollment/)
    ).toBeInTheDocument();
    const links = screen.getAllByRole("link", { name: "Express Interest" });
    expect(links).toHaveLength(2);
    links.forEach((link) =>
      expect(link).toHaveAttribute(
        "href",
        "https://hushforms.com/r3-season-of-becoming"
      )
    );
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
    expect(document.title).toBe(
      "Season of Becoming Support Group | R3 Counseling"
    );
    expect(
      document.head.querySelector('meta[name="description"]')
    ).toHaveAttribute(
      "content",
      expect.stringContaining("perimenopause and menopause")
    );
    expect(
      document.head.querySelector('link[rel="canonical"]')
    ).toHaveAttribute("href", "https://r3counseling.com/season-of-becoming");
  } finally {
    window.history.replaceState({}, "", "/");
    scrollTo.mockRestore();
  }
});
