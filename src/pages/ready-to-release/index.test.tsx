import React from "react";
import { render, screen } from "@testing-library/react";
import ReadyToRelease from "./index";

test("lists Arelis's individual therapy rate and supervision", () => {
  render(<ReadyToRelease />);

  const rate = screen.getByText(
    "Individual Therapy $50.00 — 50 min session with Arelis Keszthelyi (under clinical supervision of Tiffany Luke)"
  );
  expect(rate.tagName).toBe("LI");
  expect(rate.parentElement?.lastElementChild).toBe(rate);
});

test("lists Tiffany Cook-King's individual therapy rate", () => {
  render(<ReadyToRelease />);

  const rate = screen.getByText(/50 min session with Tiffany Cook-King/);
  expect(rate.tagName).toBe("LI");
  expect(rate).toHaveTextContent(
    "Individual Therapy $100.00 — 50 min session with Tiffany Cook-King (under clinical supervision of Dr. Kendra Roberson) — Equity Scale Available"
  );
});

test("lists each clinician's cancellation fee", () => {
  render(<ReadyToRelease />);

  expect(
    screen.getByText(
      "In the event that you do not attend your scheduled therapy appointment or fail to reschedule/cancel at least 24 hours prior to your appointment, you will be charged a fee of $75.00 (with Tiffany Luke or Niya), $100.00 (with Tiffany Cook-King), $150.00 (with Nicole Thoms Fuentes), or $50.00 (with Arelis)."
    )
  ).toBeInTheDocument();
});
