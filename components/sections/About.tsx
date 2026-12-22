import { portfolioCopy } from "@/data/portfolio";
export default function About() {
  return (
    <section className="section" id="about" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-no">{portfolioCopy.about1}</div>
            <h2>
              {portfolioCopy.about2}
              <br />
              {portfolioCopy.about3}
            </h2>
          </div>
          <p className="section-intro">{portfolioCopy.about4}</p>
        </div>
        <div className="statement">{portfolioCopy.about5}</div>
        <div className="three">
          <article className="tile">
            <small>{portfolioCopy.about6}</small>
            <h3>{portfolioCopy.about7}</h3>
            <p>{portfolioCopy.about8}</p>
          </article>
          <article className="tile">
            <small>{portfolioCopy.about9}</small>
            <h3>{portfolioCopy.about10}</h3>
            <p>{portfolioCopy.about11}</p>
          </article>
          <article className="tile">
            <small>{portfolioCopy.about12}</small>
            <h3>{portfolioCopy.about13}</h3>
            <p>{portfolioCopy.about14}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
