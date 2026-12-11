import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import AboutMe from "./index";
import ArelisHeadshot from "../../assets/images/arelis-keszthelyi-headshot.jpg";

test("adds Arelis's profile with her complete biography and employee schema", () => {
  const { unmount } = render(<AboutMe />);
  const toggle = screen.getByRole("button", {
    name: "Show biography for Arelis Keszthelyi",
  });
  const image = within(toggle).getByRole("img", {
    name: "Arelis Keszthelyi, therapist at R3 Counseling",
  });
  expect(image).toHaveAttribute("src", ArelisHeadshot);
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  fireEvent.keyDown(toggle, { key: "Enter" });
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  const bio = within(toggle).getByRole("region", {
    name: "Arelis Keszthelyi's biography",
  });
  const paragraphs = [
    "Do you find yourself overthinking conversations, second-guessing your decisions, or feeling guilty when you put your own needs first? Perhaps you're accustomed to showing up for everyone else but feel overwhelmed, emotionally exhausted, or disconnected from yourself. You recognize that something needs to change but aren't quite sure where to begin.",
    "I work with adults navigating anxiety, relationship challenges, people-pleasing, low self-worth, difficulty setting boundaries, and life transitions. Whether you're struggling to break familiar patterns, communicate your needs, or rediscover who you are outside of the roles you fulfill, therapy can provide a space to explore what's keeping you stuck and discover new ways of moving forward.",
    "As a clinical mental health counseling intern pursuing my graduate degree at Valdosta State University, I bring nearly two decades of experience in education and a deep appreciation for the importance of feeling genuinely seen, heard, and valued.",
    "As a wife, a mother to two young adults, the daughter of Cuban immigrants, and someone who has navigated a significant career transition, I understand how family dynamics, cultural influences, and life's changing seasons can shape our sense of identity. I also recognize how challenging it can be to navigate the expectations of others while learning to trust ourselves, honor our own needs, and define what a meaningful life looks like for us.",
    "My approach is person-centered, trauma-informed, and collaborative. Together, we can explore how your experiences and relationships have shaped you, develop healthier ways of coping, strengthen your sense of self, and recognize what is and isn't yours to carry.",
    "I offer compassion and encouragement while also gently challenging patterns that may no longer serve you. There is room in our sessions for difficult conversations, emotions, curiosity, and even moments of laughter. While my sessions are primarily in English, a little Spanglish is always welcome!",
    "You don't have to have everything figured out before beginning therapy. If you're ready to reconnect with yourself, navigate life's transitions with greater confidence, and create meaningful change, I welcome the opportunity to connect and see if we are a good fit.",
  ];
  expect(Array.from(bio.querySelectorAll("p"), (p) => p.textContent)).toEqual(paragraphs);

  const card = toggle.closest(".ant-card") as HTMLElement;
  const description = card.querySelector(".ant-card-meta-description");
  expect(description).toHaveTextContent("Clinical Mental Health Counseling Graduate Intern (M.Ed.)");
  expect(description).toHaveTextContent("Valdosta State University");
  expect(description).toHaveTextContent("Under the Clinical Supervision of Tiffany Luke, LPC, CPCS");
  expect(within(card).getByText("(ACCEPTING NEW CLIENTS)")).toBeInTheDocument();
  ["Tiffany Luke", "Nicole Thoms Fuentes", "Niya Burnette", "Tiffany Cook-King"].forEach((name) => {
    expect(screen.getByRole("button", { name: `Show biography for ${name}` })).toBeInTheDocument();
  });

  const schemaScript = document.head.querySelector('script[type="application/ld+json"]') as HTMLScriptElement;
  const schema = JSON.parse(schemaScript.textContent || "");
  expect(schema.employee).toContainEqual({
    "@type": "Person",
    name: "Arelis Keszthelyi",
    jobTitle: "Clinical Mental Health Counseling Graduate Intern (M.Ed.)",
    affiliation: { "@type": "CollegeOrUniversity", name: "Valdosta State University" },
    description: "Accepting new clients under the clinical supervision of Tiffany Luke, LPC, CPCS",
    image: new URL(ArelisHeadshot, "https://r3counseling.com/").href,
  });
  unmount();
  expect(document.head.contains(schemaScript)).toBe(false);
});

test("fits only Arelis's portrait within the existing image container", () => {
  render(<AboutMe />);
  const image = screen.getByRole("img", {
    name: "Arelis Keszthelyi, therapist at R3 Counseling",
  });
  expect(image).toHaveClass("bio-image");
  expect(image.parentElement).toHaveClass("bio-image-container");
  expect(image).toHaveStyle({ objectFit: "contain" });

  ["Tiffany Luke", "Nicole Thoms Fuentes", "Niya Burnette", "Tiffany Cook-King"].forEach((name) => {
    const otherImage = screen.getByRole("img", {
      name: `${name}, therapist at R3 Counseling`,
    });
    expect(otherImage.style.objectFit).toBe("");
  });
});
