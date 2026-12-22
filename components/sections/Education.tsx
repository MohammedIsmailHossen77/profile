import { portfolioCopy } from "@/data/portfolio";
export default function Education() {
  return (
    <section className="section education" id="education" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-no">{portfolioCopy.education1}</div>
            <h2>{portfolioCopy.education2}</h2>
          </div>
          <p className="section-intro">{portfolioCopy.education3}</p>
        </div>
        <div className="timeline">
          <article className="role">
            <time className="date">{portfolioCopy.education4}</time>
            <div>
              <h3>{portfolioCopy.education5}</h3>
              <div className="org">{portfolioCopy.education6}</div>
            </div>
          </article>
          <article className="role">
            <time className="date">{portfolioCopy.education7}</time>
            <div>
              <h3>{portfolioCopy.education8}</h3>
              <div className="org">{portfolioCopy.education9}</div>
              <p>{portfolioCopy.education10}</p>
            </div>
          </article>
          <article className="role">
            <time className="date">{portfolioCopy.education11}</time>
            <div>
              <h3>{portfolioCopy.education12}</h3>
              <div className="org">{portfolioCopy.education13}</div>
              <p>{portfolioCopy.education14}</p>
            </div>
          </article>
          <article className="role">
            <time className="date">{portfolioCopy.education15}</time>
            <div>
              <h3>{portfolioCopy.education16}</h3>
              <div className="org">{portfolioCopy.education17}</div>
              <p>{portfolioCopy.education18}</p>
            </div>
          </article>
          <article className="role">
            <time className="date">{portfolioCopy.education19}</time>
            <div>
              <h3>{portfolioCopy.education20}</h3>
              <div className="org">{portfolioCopy.education21}</div>
              <p>{portfolioCopy.education22}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
