import { portfolioCopy } from "@/data/portfolio";
export default function FocusRibbon() {
  return (
    <section className="ribbon">
      <div className="wrap ribbon-inner">
        <span className="ribbon-label">{portfolioCopy.focusRibbon1}</span>
        <strong>{portfolioCopy.focusRibbon2}</strong>
        <i>{portfolioCopy.focusRibbon3}</i>
        <strong>{portfolioCopy.focusRibbon4}</strong>
        <i>{portfolioCopy.focusRibbon5}</i>
        <strong>{portfolioCopy.focusRibbon6}</strong>
        <i>{portfolioCopy.focusRibbon7}</i>
        <strong>{portfolioCopy.focusRibbon8}</strong>
      </div>
    </section>
  );
}
