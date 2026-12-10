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

test("retains the cancellation policy and fees while adding Arelis's fee", () => {
  render(<ReadyToRelease />);

  expect(
    screen.getByText(
      "In the event that you do not attend your scheduled therapy appointment or fail to reschedule/cancel at least 24 hours prior to your appointment, you will be charged a $75.00 fee (with Tiffany or Niya) or $150.00 (with Nicole or Tiffany Cook-King) or $50.00 (with Arelis)."
    )
  ).toBeInTheDocument();
});
