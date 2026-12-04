import React from "react";
import { graphql, Link } from "gatsby";

import Seo, { personJsonLd } from "../components/Seo";
import ExperiencePreview from "../components/ExperiencePreview";
import Icon from "../components/Icon";
import LottieAnimation from "../components/LottieAnimation";
import PostListing from "../components/PostListing";
import SocialLinks from "../components/SocialLinks";
import StackShowcase from "../components/StackShowcase";
import Typewriter from "../components/Typewriter";
import config from "../data/config";
import experience, { totals } from "../data/experience";
import stack from "../data/stack";
import toPostCard from "../utilities/post";
import orbitAnimation from "../../static/assets/lottie/security-orbit.json";
import "./index.css";

/* The hero's animation only shows beside the text; below this width CSS hides
   it, and the player is not even downloaded. */
const HERO_VISUAL_MEDIA = "(min-width: 900px)";

/* Every technology named in stack.js, counted once. */
const TECH_COUNT = new Set(stack.flatMap((group) => group.items)).size;

/* Headline numbers under the hero. Each is backed by experience.js, stack.js
   or about.md; update them together. */
const STATS = [
  {
    value: totals.years,
    unit: "yrs",
    label: `of experience in total (${totals.inGermany} in Germany)`,
  },
  { value: "4", unit: "", label: "teams across two countries" },
  {
    value: String(TECH_COUNT),
    unit: "",
    label: "technologies used in production and research",
  },
  { value: "1,000+", unit: "", label: "algorithm problems solved" },
];

export default function Home({ data }) {
  const posts = data.allMarkdownRemark.nodes.map(toPostCard);
  const [latest, ...rest] = posts;
  const currentJob = experience.work.find((job) => job.current);
  const currentStudy = experience.education.find((entry) => entry.current);

  return (
    <>
      <section className="hero">
        <div className="hero__aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="hero__inner">
          <div className="hero__copy">
            <p className="hero__eyebrow">Hello, I&rsquo;m</p>

            <h1 className="hero__title">{config.author}</h1>

            <p className="hero__headline">{config.authorRole}</p>

            <p className="hero__role">
              <Typewriter strings={config.roles} />
            </p>

            <p className="hero__lede">{config.siteDescription}</p>

            <ul className="hero__now" aria-label="Currently">
              {currentJob && (
                <li>
                  <span className="hero__now-dot" aria-hidden="true" />
                  <span>
                    <strong>{currentJob.company}</strong>
                    {" · "}
                    {currentJob.role}
                  </span>
                </li>
              )}
              {currentStudy && (
                <li>
                  <span className="hero__now-dot" aria-hidden="true" />
                  <span>
                    <strong>{currentStudy.qualification}</strong>
                    {" · "}Frankfurt UAS
                  </span>
                </li>
              )}
            </ul>

            <div className="hero__actions">
              <Link className="button button--primary" to="/experience/">
                See my experience
                <Icon name="arrow-right" />
              </Link>
              <Link className="button button--ghost" to="/projects/">
                View projects
              </Link>
            </div>

            <div className="hero__socials">
              <SocialLinks socials={config.socials} />
            </div>
          </div>

          <div className="hero__visual">
            <LottieAnimation
              animationData={orbitAnimation}
              media={HERO_VISUAL_MEDIA}
            />
          </div>
        </div>
      </section>

      <div className="container">
        <ul className="stats reveal" aria-label="At a glance">
          {STATS.map((stat) => (
            <li className="stats__item" key={stat.label}>
              <span className="stats__value">
                {stat.value}
                {stat.unit && <small>{stat.unit}</small>}
              </span>
              <span className="stats__label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <StackShowcase groups={stack} />

      <div className="container">
        <ExperiencePreview work={experience.work} />

        {latest && (
          <section
            aria-labelledby="featured-heading"
            className="home__featured"
          >
            <p className="home__section-label" id="featured-heading">
              Latest post
            </p>

            <Link to={latest.slug} className="featured-card reveal">
              <span className="featured-card__eyebrow">
                {latest.category[0] && (
                  <span className="featured-card__category">
                    {latest.category[0]}
                  </span>
                )}
                <time dateTime={latest.dateISO}>{latest.date}</time>
                <span aria-hidden="true">·</span>
                <span>{latest.timeToRead} min read</span>
              </span>

              <h2 className="featured-card__title">{latest.title}</h2>

              <p className="featured-card__excerpt">{latest.excerpt}</p>

              <span className="featured-card__cta">
                Read the post
                <Icon name="arrow-right" />
              </span>
            </Link>
          </section>
        )}

        {rest.length > 0 && (
          <section aria-labelledby="recent-heading">
            <div className="section-heading">
              <h2 id="recent-heading">Recent posts</h2>
              <Link to="/posts/">All posts</Link>
            </div>

            <PostListing posts={rest} emptyMessage="No posts yet." />
          </section>
        )}
      </div>
    </>
  );
}

export const Head = () => (
  <Seo
    pathname="/"
    description={config.siteDescription}
    jsonLd={personJsonLd()}
  />
);

export const pageQuery = graphql`
  query HomePage {
    allMarkdownRemark(
      limit: 7
      sort: { frontmatter: { date: DESC } }
      filter: { frontmatter: { template: { eq: "post" } } }
    ) {
      nodes {
        ...PostCardFields
      }
    }
  }
`;
