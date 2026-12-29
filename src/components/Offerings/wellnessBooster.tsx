import { Link } from "react-router-dom";
import {
  SEASON_OF_BECOMING_INTEREST_URL,
  SEASON_OF_BECOMING_PATH,
} from "../../constants/seasonOfBecoming";

const WellnessBooster = (
  <div>
    <p>
      An eight-week, intimate, virtual support group for women with ADHD
      navigating perimenopause and menopause. This group offers an intentional
      space for women to connect, gain a deeper understanding of their
      experiences, develop practical strategies, and feel supported while being
      in community during this season of life. This is a facilitated, closed
      support group, not group psychotherapy or individualized mental health
      treatment.
    </p>
    <p>
      <strong style={{ color: "#839abf" }}>
        Duration: 8 weeks
        <br />
        Dates: February 24 – April 14, 2027
        <br />
        Schedule: Wednesdays, 7:00 PM – 8:30 PM ET
        <br />
        Location: Virtual
        <br />
        Cost: $70.00 per week / $560.00 paid in full
      </strong>
    </p>
    <a className="offerings-link-button" href={SEASON_OF_BECOMING_INTEREST_URL}>
      Express Interest
    </a>{" "}
    <Link className="offerings-link-button" to={SEASON_OF_BECOMING_PATH}>
      Learn More
    </Link>
  </div>
);

export default WellnessBooster;
