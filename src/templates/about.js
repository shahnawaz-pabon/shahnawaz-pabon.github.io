import React from "react";
import { graphql, Link } from "gatsby";

import Icon from "../components/Icon";
import Seo from "../components/Seo";
import SocialLinks from "../components/SocialLinks";
import config from "../data/config";
import experience, { totals } from "../data/experience";
import "../styles/prose.css";
import "../styles/about.css";

/**
 * The standalone About page: a header built from site data, then the narrative
 * from `content/about.md`.
 *
 * The facts row reads `src/data/experience.js`, so the About page, the home
 * page and /experience/ can never disagree about the current job or degree.
 *
 * There is still no Lottie here: the page is text-heavy, and a player pushed
 * the actual content below the fold. The monogram's ring is plain CSS.
 */
export default function About({ data }) {
  const page = data.markdownRemark;
  const job = experience.work.find((entry) => entry.current);
  const study = experience.education.find((entry) => entry.current);

  const initials = config.author
    .split(" ")
    .map((word) => word[0])
    .join("");

  const facts = [
    job && { label: "Now", value: job.company, note: job.role },
    study && {
      label: "Studying",
      value: study.qualification,
      note: study.institution,
    },
    {
      label: "Experience",
      value: `${totals.years} years in total`,
      note: `(${totals.inGermany} years in Germany)`,
    },
    {
      label: "Based in",
      value: "Hesse, Germany",
      note: "Darmstadt · Frankfurt",
    },
  ].filter(Boolean);

  return (
    <>
      <header className="about-hero">
        <div className="about-hero__inner">
          <div className="about-hero__avatar" aria-hidden="true">
            <span>{initials}</span>
          </div>

          <div>
            <p className="about-hero__eyebrow">{page.frontmatter.title}</p>
            <h1 className="about-hero__name">{config.author}</h1>
            <p className="about-hero__role">{config.authorRole}</p>
            {page.frontmatter.lead && (
              <p className="about-hero__lead">{page.frontmatter.lead}</p>
            )}

            <div className="about-hero__actions">
              <Link className="button button--primary" to="/experience/">
                See my experience
                <Icon name="arrow-right" />
              </Link>
              <Link className="button button--ghost" to="/contact/">
                Get in touch
              </Link>
            </div>

            <div className="about-hero__socials">
              <SocialLinks socials={config.socials} />
            </div>
          </div>
        </div>
      </header>

      <div className="container container--narrow">
        <ul className="about-facts" aria-label="At a glance">
          {facts.map((fact) => (
            <li className="about-facts__item" key={fact.label}>
              <span className="about-facts__label">{fact.label}</span>
              <span className="about-facts__value">{fact.value}</span>
              <span className="about-facts__note">{fact.note}</span>
            </li>
          ))}
        </ul>

        <article
          className="prose prose--about"
          dangerouslySetInnerHTML={{ __html: page.html }}
        />
      </div>
    </>
  );
}

export const Head = ({ data }) => (
  <Seo
    title={data.markdownRemark.frontmatter.title}
    pathname={data.markdownRemark.fields.slug}
    description={`About ${config.author}, ${config.authorRole}.`}
  />
);

export const query = graphql`
  query AboutPage($slug: String!) {
    markdownRemark(
      fields: { slug: { eq: $slug } }
      frontmatter: { template: { eq: "about" } }
    ) {
      html
      fields {
        slug
      }
      frontmatter {
        title
        lead
      }
    }
  }
`;
