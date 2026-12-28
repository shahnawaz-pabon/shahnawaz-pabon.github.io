import React from "react";

import CommitGraph from "../components/CommitGraph";
import Seo from "../components/Seo";
import config from "../data/config";
import experience, { totals } from "../data/experience";
import commitHash from "../utilities/commitHash";
import "../styles/experience.css";

/**
 * One entry of the log. Work and education entries have different fields but
 * the same shape on screen, so both map onto this.
 *
 * `points` and `chips` only render when non-empty, which is how the same
 * component serves a role with three bullet points and a degree with none.
 */
function LogEntry({
  branch,
  period,
  title,
  subtitle,
  subtitleLabel,
  subtitleUrl,
  meta,
  note,
  points,
  groups,
  also,
  chips,
  current = false,
}) {
  return (
    <li className={`log__entry reveal${current ? " is-current" : ""}`}>
      <p className="log__commit">
        <span aria-hidden="true">
          commit {commitHash(title, subtitle, period)}
        </span>
        {current && (
          <span className="log__ref">
            <span aria-hidden="true">HEAD → {branch}</span>
            <span className="visually-hidden">Current</span>
          </span>
        )}
      </p>

      <h3 className="log__title">{title}</h3>

      <dl className="log__fields">
        <div>
          <dt>{subtitleLabel}:</dt>
          <dd>
            {subtitleUrl ? (
              <a href={subtitleUrl} target="_blank" rel="noopener noreferrer">
                {subtitle}
              </a>
            ) : (
              subtitle
            )}
          </dd>
        </div>
        <div>
          <dt>Date:</dt>
          <dd>{period}</dd>
        </div>
        {meta && (
          <div>
            <dt>Location:</dt>
            <dd>{meta}</dd>
          </div>
        )}
      </dl>

      {note && <p className="log__note">{note}</p>}

      {points?.length > 0 && (
        <ul className="log__points">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}

      {groups?.map((group) => (
        <div className="log__group" key={group.name}>
          <h4 className="log__group-title">{group.name}</h4>
          <ul className="log__points">
            {group.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}

      {also && <p className="log__also">{also}</p>}

      {chips?.length > 0 && (
        <ul className="log__chips">
          {chips.map((chip) => (
            <li className="chip" key={chip}>
              {chip}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/**
 * Work history and education, laid out like the output of `git log --graph`.
 *
 * Content lives in `src/data/experience.js`; this file only decides how it is
 * laid out, so adding a job or a degree never means touching JSX.
 */
export default function Experience() {
  const { work, education } = experience;

  return (
    <div className="container container--narrow">
      <CommitGraph />

      <div className="section-heading">
        <h1>Experience</h1>
        <p className="experience__intro">
          {totals.years} years of experience ({totals.inGermany} in Germany)
          across backend, geospatial, mobile and security work — most recent
          first.
        </p>
      </div>

      {work?.length > 0 && (
        <>
          <h2 className="experience__heading">
            <span aria-hidden="true">$ git log --graph </span>
            Work
          </h2>
          <ol className="log">
            {work.map((entry) => (
              <LogEntry
                key={`${entry.role}-${entry.company}`}
                period={entry.period}
                title={entry.role}
                branch="work"
                subtitleLabel="Company"
                subtitle={entry.company}
                subtitleUrl={entry.companyUrl}
                meta={entry.location}
                note={entry.summary}
                points={entry.highlights}
                groups={entry.projects}
                also={entry.also}
                chips={entry.stack}
                current={entry.current}
              />
            ))}
          </ol>
        </>
      )}

      {education?.length > 0 && (
        <>
          <h2 className="experience__heading">
            <span aria-hidden="true">$ git log --graph </span>
            Education
          </h2>
          <ol className="log">
            {education.map((entry) => (
              <LogEntry
                key={entry.qualification}
                period={entry.period}
                title={entry.qualification}
                branch="education"
                subtitleLabel="School"
                subtitle={entry.institution}
                subtitleUrl={entry.institutionUrl}
                meta={entry.location}
                note={entry.detail}
                chips={entry.focus}
                current={entry.current}
              />
            ))}
          </ol>
        </>
      )}
    </div>
  );
}

export const Head = () => (
  <Seo
    title="Experience"
    pathname="/experience/"
    description={`Work history and education for ${config.author}, a ${config.authorRole}.`}
  />
);
