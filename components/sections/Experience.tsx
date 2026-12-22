import { portfolioCopy } from "@/data/portfolio";
export default function Experience() {
  return (
    <section className="section" id="experience" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-no">{portfolioCopy.experience1}</div>
            <h2>
              {portfolioCopy.experience2}
              <br />
              {portfolioCopy.experience3}
            </h2>
          </div>
          <p className="section-intro">{portfolioCopy.experience4}</p>
        </div>
        <div className="timeline">
          <article className="role">
            <time className="date">{portfolioCopy.experience5}</time>
            <div>
              <h3>{portfolioCopy.experience6}</h3>
              <div className="org">{portfolioCopy.experience7}</div>
              <p>{portfolioCopy.experience8}</p>
            </div>
          </article>
          <article className="role">
            <time className="date">{portfolioCopy.experience9}</time>
            <div>
              <h3>{portfolioCopy.experience10}</h3>
              <div className="org">{portfolioCopy.experience11}</div>
              <p>{portfolioCopy.experience12}</p>
            </div>
          </article>
          <article className="role">
            <time className="date">{portfolioCopy.experience13}</time>
            <div>
              <h3>{portfolioCopy.experience14}</h3>
              <div className="org">{portfolioCopy.experience15}</div>
              <p>{portfolioCopy.experience16}</p>
            </div>
          </article>
          <article className="role">
            <time className="date">{portfolioCopy.experience17}</time>
            <div>
              <h3>{portfolioCopy.experience18}</h3>
              <div className="org">{portfolioCopy.experience19}</div>
              <p>{portfolioCopy.experience20}</p>
            </div>
          </article>
          <article className="role">
            <time className="date">{portfolioCopy.experience21}</time>
            <div>
              <h3>{portfolioCopy.experience22}</h3>
              <div className="org">{portfolioCopy.experience23}</div>
              <p>{portfolioCopy.experience24}</p>
            </div>
          </article>
          <article className="role">
            <time className="date">{portfolioCopy.experience25}</time>
            <div>
              <h3>{portfolioCopy.experience26}</h3>
              <div className="org">{portfolioCopy.experience27}</div>
              <p>{portfolioCopy.experience28}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
