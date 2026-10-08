import React from "react";

/*
 * `SocialLinks` is imported before `LottieAnimation` on purpose. Its stylesheet
 * reaches every page through the footer, so it lands in the shared CSS chunk;
 * importing it here first keeps the same relative order on this page and stops
 * webpack reporting a conflicting CSS order between this page and the 404 page
 * (which also pulls in `LottieAnimation`). Nothing overlaps visually either way.
 */
import Seo from "../components/Seo";
import SocialLinks from "../components/SocialLinks";
import LottieAnimation from "../components/LottieAnimation";
import config from "../data/config";
import telegramAnimation from "../../static/assets/lottie/telegram.json";
import "../styles/contact.css";

export default function Contact() {
  return (
    <div className="container container--narrow">
      <header className="contact__header">
        <LottieAnimation
          animationData={telegramAnimation}
          className="contact__animation"
          label="An animated paper plane"
        />

        <h1>Get in touch</h1>
        <p className="contact__lede">
          Whether it is a question about something I wrote, a bug you spotted,
          or an opportunity you want to talk about — I would be glad to hear
          from you.
        </p>
      </header>

      {/*
        No address is printed here on purpose: published addresses get
        harvested. Every profile below has a way to reach me, and LinkedIn
        takes a direct message, so there is nothing this page needs to spell
        out.
      */}
      <section className="contact__socials" aria-labelledby="elsewhere-heading">
        <h2 id="elsewhere-heading">Find me on</h2>
        <SocialLinks socials={config.socials} withLabels />
      </section>
    </div>
  );
}

export const Head = () => (
  <Seo
    title="Contact"
    pathname="/contact/"
    description={`Contact ${config.author}, ${config.authorRole}.`}
  />
);
