import React from "react";
import { graphql, Link } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";

import AyahWindow from "../components/AyahWindow";
import StackShowcase from "../components/StackShowcase";
import Seo, { personJsonLd } from "../components/Seo";
import Icon from "../components/Icon";
import PostListing from "../components/PostListing";
import SocialLinks from "../components/SocialLinks";
import Typewriter from "../components/Typewriter";
import ayahs from "../data/ayahs";
import config from "../data/config";
import experience from "../data/experience";
import stack from "../data/stack";
import toPostCard from "../utilities/post";
import "./index.css";

export default function Home({ data }) {
  const posts = data.allMarkdownRemark.nodes.map(toPostCard);
  const [latest, ...rest] = posts;
  const latestImage = getImage(latest?.featuredImage);
  const currentJob = experience.work.find((job) => job.current);
  const currentStudy = experience.education.find((entry) => entry.current);

  return (
    <>
      <section className="hero">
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
            <AyahWindow ayahs={ayahs} />
          </div>
        </div>
      </section>

      <StackShowcase groups={stack} />

      <div className="container">
        {latest && (
          <section
            aria-labelledby="featured-heading"
            className="home__featured"
          >
            <p className="home__section-label" id="featured-heading">
              Latest post
            </p>

            <Link to={latest.slug} className="featured-card reveal">
              {latestImage && (
                <span className="featured-card__media" aria-hidden="true">
                  <GatsbyImage
                    image={latestImage}
                    alt=""
                    className="featured-card__image"
                  />
                </span>
              )}

              <span className="featured-card__body">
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

                <span className="featured-card__cta">
                  Read the post
                  <Icon name="arrow-right" />
                </span>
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
      sort: [{ frontmatter: { date: DESC } }, { fields: { slug: DESC } }]
      filter: { frontmatter: { template: { eq: "post" } } }
    ) {
      nodes {
        ...PostCardFields
      }
    }
  }
`;
