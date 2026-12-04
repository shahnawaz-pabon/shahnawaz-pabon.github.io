import React from "react";
import { Link } from "gatsby";

import Icon from "../Icon";
import "./now-spotlight.css";

/**
 * The home page's "Right now" section: the current role and the degree in
 * progress, side by side, each in a card with an animated gradient border.
 *
 * Takes the entries straight from `src/data/experience.js`, so changing jobs
 * means editing data, not this component.
 */
export default function NowSpotlight({ job, study }) {
  if (!job && !study) return null;

  return (
    <section className="now" aria-labelledby="now-heading">
      <div className="section-heading">
        <h2 id="now-heading">Right now</h2>
        <Link to="/experience/">Full experience</Link>
      </div>

      <div className="now__grid reveal">
        {job && (
          <article className="now-card now-card--job">
            <p className="now-card__eyebrow">
              <span className="now-card__live" aria-hidden="true" />
              Current role · {job.period}
            </p>
            <h3 className="now-card__title">{job.role}</h3>
            <p className="now-card__org">
              {job.companyUrl ? (
                <a
                  href={job.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {job.company}
                </a>
              ) : (
                job.company
              )}
              {job.location && (
                <span className="now-card__meta">{job.location}</span>
              )}
            </p>
            {job.summary && <p className="now-card__summary">{job.summary}</p>}

            {job.projects?.length > 0 && (
              <ul className="now-card__projects">
                {job.projects.map((project) => (
                  <li key={project.name}>
                    <strong>{project.name}</strong>
                    <span>{project.points[0]}</span>
                  </li>
                ))}
              </ul>
            )}

            {job.stack?.length > 0 && (
              <ul className="now-card__chips">
                {job.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            <Link className="now-card__cta" to="/experience/">
              Projects in detail
              <Icon name="arrow-right" />
            </Link>
          </article>
        )}

        {study && (
          <article className="now-card now-card--study">
            <p className="now-card__eyebrow">
              <span className="now-card__live" aria-hidden="true" />
              Studying · {study.period}
            </p>
            <h3 className="now-card__title">{study.qualification}</h3>
            <p className="now-card__org">
              {study.institutionUrl ? (
                <a
                  href={study.institutionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {study.institution}
                </a>
              ) : (
                study.institution
              )}
              {study.location && (
                <span className="now-card__meta">{study.location}</span>
              )}
            </p>
            {study.detail && (
              <p className="now-card__summary">{study.detail}</p>
            )}

            {study.focus?.length > 0 && (
              <ul className="now-card__chips">
                {study.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </article>
        )}
      </div>
    </section>
  );
}
