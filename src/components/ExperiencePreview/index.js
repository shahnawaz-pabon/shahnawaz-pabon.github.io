import React from "react";
import { Link } from "gatsby";

import "./experience-preview.css";

/** How many stack chips each row shows; the full list is on /experience/. */
const CHIPS_PER_ROLE = 5;

/**
 * A compact career timeline for the home page: one row per role with its
 * period, company and leading technologies. The detail lives on /experience/.
 */
export default function ExperiencePreview({ work }) {
  if (!work?.length) return null;

  return (
    <section className="career" aria-labelledby="career-heading">
      <div className="section-heading">
        <h2 id="career-heading">Career</h2>
        <Link to="/experience/">Full experience</Link>
      </div>

      <ol className="career__list reveal">
        {work.map((job) => (
          <li
            className={`career__item${job.current ? " is-current" : ""}`}
            key={`${job.role}-${job.company}`}
          >
            <span className="career__period">{job.period}</span>
            <div className="career__body">
              <h3 className="career__role">
                {job.role}
                {job.current && <span className="career__now">Now</span>}
              </h3>
              <p className="career__company">{job.company}</p>
              {job.companyNote && (
                <p className="career__note">{job.companyNote}</p>
              )}
              {job.stack?.length > 0 && (
                <ul className="career__chips">
                  {job.stack.slice(0, CHIPS_PER_ROLE).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
