import { portfolioCopy } from "@/data/portfolio";
import Image from "next/image";
import { heroPhoto } from "@/data/photos";
export default function Hero() {
  return (
    <section className="wrap hero">
      <div>
        <div className="eyebrow">{portfolioCopy.hero1}</div>
        <h1>
          {portfolioCopy.hero2}
          <em>{portfolioCopy.hero3}</em>
        </h1>
        <p className="intro">{portfolioCopy.hero4}</p>
        <div className="actions">
          <a className="button primary" href="#experience">
            {portfolioCopy.hero5}
          </a>
          <a
            className="button secondary"
            href="/Mohammed_Ismail_Hossen_CV.pdf"
            download
          >
            {portfolioCopy.hero6}
          </a>
          <a
            className="button secondary"
            href="https://www.linkedin.com/in/mdiismail77"
            target="_blank"
            rel="noopener noreferrer"
          >
            {portfolioCopy.hero7}
          </a>
        </div>
      </div>
      <aside className="portrait-card">
        <Image
          src={heroPhoto}
          alt="Portrait of Mohammed Ismail Hossen"
          sizes="(max-width: 620px) 90vw, (max-width: 850px) 42vw, 420px"
          placeholder="blur"
          preload
        />
        <div className="portrait-caption">
          <span>{portfolioCopy.hero8}</span>
          <small>{portfolioCopy.hero9}</small>
        </div>
      </aside>
    </section>
  );
}
