import { ArrowDown } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import { imageProps } from "../data/imageMetadata";
import { Link } from "../lib/router";

export function HeroVideo() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet={imageProps(siteConfig.heroPosterMobile).srcSet ?? siteConfig.heroPosterMobile} sizes="100vw" />
          <img className="hero__poster" src={siteConfig.heroPoster} {...imageProps(siteConfig.heroPoster)} sizes="100vw" alt="" fetchPriority="high" decoding="async" />
        </picture>
        {siteConfig.heroVideo && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            poster={siteConfig.heroPoster}
          >
            <source src={siteConfig.heroVideo} type="video/mp4" />
          </video>
        )}
      </div>
      <div className="hero__overlay" />
      <div className="container hero__content">
        <h1 id="hero-title">
          <span className="hero__kicker">Sala per feste ad Arzano · Napoli Nord</span>{" "}
          Ogni evento merita il suo ingresso.
        </h1>
        <p className="hero__lead">
          La sala tutta per te, un evento alla volta: diciottesimi, compleanni e cerimonie fino a 150 ospiti.
          Cucina, allestimenti e intrattenimento su misura.
        </p>
        <div className="button-group">
          <Link className="button button--gold" to="/contatti">
            Chiedi disponibilità
          </Link>
          <Link className="button button--ghost" to="/location">
            Scopri la location
          </Link>
        </div>
      </div>
      <a className="scroll-cue" href="#intro" aria-label="Scopri di più">
        <span>Scorri</span>
        <ArrowDown aria-hidden="true" size={16} />
      </a>
    </section>
  );
}
