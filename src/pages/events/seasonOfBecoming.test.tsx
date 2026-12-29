import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route } from "react-router-dom";
import Events from "./index";
import SeasonOfBecoming from "../season-of-becoming";

test("shows the upcoming flyer first and keeps enlargement distinct from navigation", () => {
  const scrollTo = jest.spyOn(window, "scrollTo").mockImplementation(() => {});
  render(
    <MemoryRouter initialEntries={["/events"]}>
      <Route exact path="/events">
        <Events />
      </Route>
      <Route exact path="/season-of-becoming">
        <SeasonOfBecoming />
      </Route>
    </MemoryRouter>
  );

  const event = screen.getAllByRole("article")[0];
  const flyerButton = within(event).getByRole("button", {
    name: /season of becoming support group flyer/i,
  });
  expect(within(flyerButton).getByRole("img")).toHaveAttribute("width", "1080");
  expect(within(flyerButton).getByRole("img")).toHaveAttribute(
    "height",
    "1350"
  );
  expect(event.querySelector('[itemprop="startDate"]')).toHaveAttribute(
    "content",
    "2027-02-24T19:00:00-05:00"
  );
  expect(event.querySelector('[itemprop="endDate"]')).toHaveAttribute(
    "content",
    "2027-04-14T20:30:00-04:00"
  );
  fireEvent.click(flyerButton);
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

  const learnMore = within(event).getByRole("link", {
    name: /learn more about season of becoming/i,
  });
  expect(learnMore).toHaveAttribute("href", "/season-of-becoming");
  fireEvent.click(learnMore);
  expect(
    screen.getByRole("heading", { name: "Season of Becoming Support Group" })
  ).toBeInTheDocument();
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(scrollTo).toHaveBeenCalledWith(0, 0);
  scrollTo.mockRestore();
});
