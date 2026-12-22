import MobileMenu from "@/components/MobileMenu";
import { portfolioCopy } from "@/data/portfolio";
export default function Header() {
  return (
    <header className="wrap topbar" id="top">
      <a className="brand" href="#top">
        {portfolioCopy.header1}
        <b>{portfolioCopy.header2}</b>
      </a>
      <nav className="nav" aria-label="Main navigation">
        <a href="#about">{portfolioCopy.header3}</a>
        <a href="#experience">{portfolioCopy.header4}</a>
        <a href="#leadership">{portfolioCopy.header5}</a>
        <a href="#education">{portfolioCopy.header6}</a>
        <a href="#contact">{portfolioCopy.header7}</a>
      </nav>
      <a className="nav-cta" href="#contact">
        {portfolioCopy.header8}
      </a>
      <MobileMenu />
    </header>
  );
}
