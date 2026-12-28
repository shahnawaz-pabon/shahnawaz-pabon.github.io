import React from "react";

/*
 * `SocialLinks` is imported before the animation on purpose. Its stylesheet
 * reaches every page through the footer, so it lands in the shared CSS chunk;
 * importing it here first keeps the same relative order on this page and stops
 * webpack reporting a conflicting CSS order between this page and the 404 page.
 */
import Seo from "../components/Seo";
import Icon from "../components/Icon";
import { ICON_NAMES } from "../components/SocialLinks";
import PaperPlane from "../components/PaperPlane";
import config from "../data/config";
import "../styles/contact.css";

const linkedIn = config.socials.find((social) => social.icon === "linkedin");

export default function Contact() {
  return (
    <>
      <header className="contact-hero">
        <div className="contact-hero__inner">
          <div>
            <p className="contact-hero__eyebrow">Contact</p>
            <h1 className="contact-hero__title">Get in touch</h1>
            <p className="contact-hero__lede">
              Whether it is a question about something I wrote, a bug you
              spotted, or an opportunity you want to talk about — I would be
              glad to hear from you.
            </p>

            {linkedIn && (
              <a
                className="button button--primary"
                href={linkedIn.url}
                target="_blank"
                rel="me noopener noreferrer"
              >
                Message me on LinkedIn
                <Icon name="arrow-right" />
              </a>
            )}
          </div>

          <PaperPlane />
        </div>
      </header>

      {/*
        No address is printed here on purpose: published addresses get
        harvested. Every profile below has a way to reach me, and LinkedIn
        takes a direct message, so there is nothing this page needs to spell
        out.
      */}
      <section className="container" aria-labelledby="elsewhere-heading">
        <h2 className="contact__heading" id="elsewhere-heading">
          Find me on
        </h2>

        <ul className="contact__cards">
          {config.socials.map((social) => (
            <li key={social.name}>
              <a
                className="contact-card"
                href={social.url}
                target="_blank"
                rel="me noopener noreferrer"
              >
                <span className="contact-card__icon">
                  <Icon name={ICON_NAMES[social.icon] || "github"} />
                </span>
                <span className="contact-card__body">
                  <span className="contact-card__name">{social.name}</span>
                  <span className="contact-card__note">{social.note}</span>
                </span>
                <Icon name="external-link" className="contact-card__arrow" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export const Head = () => (
  <Seo
    title="Contact"
    pathname="/contact/"
    description={`Contact ${config.author}, ${config.authorRole}.`}
  />
);
