import React from "react";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Offerings from "./index";
import IndividualTherapyPhoto from "../../assets/images/individual-therapy.jpg";

test.each([false, true])(
  "shows the updated Individual Therapy fee and photo (mobile: %s)",
  (isMobile) => {
    render(
      <MemoryRouter>
        <Offerings isMobile={isMobile} />
      </MemoryRouter>
    );

    const heading = screen.getByRole("heading", { name: "Individual Therapy" });
    const card = heading.closest(".ant-card") as HTMLElement;
    const details = within(card).getByText(
      "Duration: 1 Hour; Private Pay Fee: Range $195–$100; sliding scale and equity scale rates available."
    );
    expect(details.tagName).toBe("STRONG");
    expect(details).toHaveStyle({ color: "#839abf" });
    expect(within(card).getByText(/Let’s talk one-on-one/)).toHaveTextContent(
      "Let’s talk one-on-one in a safe, non-judgmental, relaxed, and supportive environment. Allow me to gain an understanding of your past and present experiences through your lens. Let’s explore the impact of your emotions and thoughts on present behaviors. Let’s align to RELEASE, RESTORE and REDEFINE the next phase of your journey!"
    );
    const layout = heading.closest(".offerings-card-layout") as HTMLElement;
    const photo = within(layout).getByRole("img", { name: "Individual Therapy" });
    expect(photo).toHaveAttribute("src", IndividualTherapyPhoto);
    expect(photo).toHaveAttribute("alt", "Individual Therapy");
    expect(
      photo.closest(".offerings-card-media") as HTMLElement
    ).not.toHaveStyle("--offerings-image-position: 50% 10%");
  }
);

test.each([false, true])(
  "shows the Season of Becoming offering and interest link (mobile: %s)",
  (isMobile) => {
    render(
      <MemoryRouter>
        <Offerings isMobile={isMobile} />
      </MemoryRouter>
    );

    const heading = screen.getByRole("heading", {
      name: "Season of Becoming Support Group",
    });
    const card = heading.closest(".ant-card") as HTMLElement;
    expect(card).toBeInTheDocument();
    expect(
      within(card).getByText(
        "An eight-week, intimate, virtual support group for women with ADHD navigating perimenopause and menopause. This group offers an intentional space for women to connect, gain a deeper understanding of their experiences, develop practical strategies, and feel supported while being in community during this season of life. This is a facilitated, closed support group, not group psychotherapy or individualized mental health treatment."
      )
    ).toBeInTheDocument();
    [
      "Duration: 8 weeks",
      "Dates: February 24 – April 14, 2027",
      "Schedule: Wednesdays, 7:00 PM – 8:30 PM ET",
      "Location: Virtual",
      "Cost: $70.00 per week / $560.00 paid in full",
    ].forEach((detail) => {
      const text = within(card).getByText(
        new RegExp(detail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      );
      expect(text.tagName).toBe("STRONG");
      expect(text).toHaveStyle({ color: "#839abf" });
    });
    expect(
      within(card).getByRole("link", { name: "Express Interest" })
    ).toHaveAttribute("href", "https://hushforms.com/r3-season-of-becoming");
    expect(within(card).getByRole("link", { name: "Learn More" })).toHaveAttribute("href", "/season-of-becoming");
    expect(screen.queryByText(/EmpowerHer/i)).not.toBeInTheDocument();
  }
);

test("updates the offerings structured data and removes it on unmount", () => {
  const { unmount } = render(
    <MemoryRouter>
      <Offerings isMobile={false} />
    </MemoryRouter>
  );
  const script = document.getElementById("offerings-page-schema");
  expect(script).not.toBeNull();
  const schema = JSON.parse(script!.textContent!);
  const services = schema["@graph"][0].mainEntity.itemListElement.map(
    (offer: { itemOffered: { name: string; description: string } }) =>
      offer.itemOffered
  );
  expect(services).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        name: "Season of Becoming Support Group",
        description: expect.stringContaining("not group psychotherapy"),
      }),
    ])
  );
  expect(script!.textContent).not.toMatch(/EmpowerHer/i);
  unmount();
  expect(document.getElementById("offerings-page-schema")).toBeNull();
});
