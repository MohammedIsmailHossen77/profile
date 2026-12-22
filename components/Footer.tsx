import { portfolioCopy } from "@/data/portfolio";
export default function Footer() {
  return (
    <footer className="wrap footer">
      <span>
        {portfolioCopy.footer1}
        {2026}
        {portfolioCopy.footer2}
      </span>
      <span>
        <a href="/Mohammed_Ismail_Hossen_CV.pdf">{portfolioCopy.footer3}</a>
        {portfolioCopy.footer4}
        <a href="#top" className="backtop">
          {portfolioCopy.footer5}
        </a>
      </span>
    </footer>
  );
}
