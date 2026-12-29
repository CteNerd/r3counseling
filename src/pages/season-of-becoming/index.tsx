import { useEffect } from "react";
import SeasonOfBecomingHero from "../../assets/images/Tiffany-playing-bowls.png";
import SeasonOfBecomingFlyer from "../../assets/images/2027/season-of-becoming-support-group.png";
import {
  SEASON_OF_BECOMING_FLYER_DESCRIPTION,
  SEASON_OF_BECOMING_INTEREST_URL,
} from "../../constants/seasonOfBecoming";
import "./season-of-becoming.css";

function ExpressInterest() {
  return (
    <a
      className="season-of-becoming-cta"
      href={SEASON_OF_BECOMING_INTEREST_URL}
    >
      Express Interest
    </a>
  );
}

export default function SeasonOfBecoming() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="season-of-becoming">
      <header className="season-of-becoming-header">
        <div
          className="season-of-becoming-hero"
          style={{ backgroundImage: `url(${SeasonOfBecomingHero})` }}
        >
          <p className="season-of-becoming-hero-title">
            <span className="season-of-becoming-hero-presenter">
              R3 Counseling Presents:
            </span>{" "}
            <span className="season-of-becoming-hero-season">Season of</span>{" "}
            <span className="season-of-becoming-hero-script">Becoming</span>
          </p>
        </div>
        <h1>Season of Becoming Support Group</h1>
        <p className="season-of-becoming-subtitle">
          Navigating ADHD Through Perimenopause and Menopause
        </p>
      </header>

      <section className="season-of-becoming-intro">
        <div className="season-of-becoming-copy">
          <p>
            An eight-week, intimate, virtual support group for women with ADHD
            navigating perimenopause and menopause. This group offers an
            intentional space for women to connect, gain a deeper understanding
            of their experiences, develop practical strategies, and feel
            supported while being in community during this season of life.
          </p>
          <p>
            This is a facilitated, closed support group, not group psychotherapy
            or individualized mental health treatment.
          </p>
          <ExpressInterest />
        </div>
        <img
          className="season-of-becoming-flyer"
          src={SeasonOfBecomingFlyer}
          alt={SEASON_OF_BECOMING_FLYER_DESCRIPTION}
          width={1080}
          height={1350}
        />
      </section>

      <div className="season-of-becoming-details">
        <section>
          <h2>What We Will Explore</h2>
          <ul>
            <li>Brain fog and hormonal changes</li>
            <li>Emotional regulation and overwhelm</li>
            <li>Unmasking and identity</li>
            <li>Holistic healing and reconnection with self</li>
            <li>Practical strategies for navigating daily life</li>
            <li>
              Experiential practices to integrate strategies into everyday life
            </li>
            <li>Self-compassion and connection through community</li>
          </ul>
        </section>

        <section>
          <h2>Group Details</h2>
          <ul className="season-of-becoming-facts">
            <li>
              <strong>Duration:</strong> 8 weeks
            </li>
            <li>
              <strong>Dates:</strong> February 24 – April 14, 2027
            </li>
            <li>
              <strong>Schedule:</strong> Wednesdays, 7:00 PM – 8:30 PM ET
            </li>
            <li>
              <strong>Location:</strong> Virtual
            </li>
            <li>
              <strong>Cost:</strong> $70.00 per week / $560.00 paid in full
            </li>
            <li>
              <strong>Facilitator:</strong> Tiffany Cook-King, LMSW
            </li>
            <li>
              <strong>Guest Facilitator:</strong> Tiffany Luke, LPC
            </li>
            <li>
              <strong>Group Capacity:</strong> Limited to 8 women
            </li>
          </ul>
          <h3>Curated Wellness Goodie Bag</h3>
          <p>
            Each participant will receive a thoughtfully curated wellness goodie
            bag, delivered directly to her doorstep, with intentional resources
            and items to support her journey through this season of becoming.
          </p>
        </section>
      </div>

      <section className="season-of-becoming-interest">
        <h2>Express Interest</h2>
        <p>
          Submitting the interest form does not guarantee enrollment. The R3
          team will review submissions and contact interested participants
          regarding next steps.
        </p>
        <ExpressInterest />
      </section>
    </main>
  );
}
