import { portfolioCopy } from "@/data/portfolio";
export default function Leadership() {
  return (
    <section className="section" id="leadership" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-no">{portfolioCopy.leadership1}</div>
            <h2>
              {portfolioCopy.leadership2}
              <br />
              {portfolioCopy.leadership3}
            </h2>
          </div>
          <p className="section-intro">{portfolioCopy.leadership4}</p>
        </div>
        <div className="work-grid">
          <article className="work-card">
            <div className="copy">
              <small>{portfolioCopy.leadership5}</small>
              <h3>{portfolioCopy.leadership6}</h3>
              <p>{portfolioCopy.leadership7}</p>
            </div>
          </article>
          <article className="work-card">
            <div className="copy">
              <small>{portfolioCopy.leadership8}</small>
              <h3>{portfolioCopy.leadership9}</h3>
              <p>{portfolioCopy.leadership10}</p>
            </div>
          </article>
          <article className="work-card">
            <div className="copy">
              <small>{portfolioCopy.leadership11}</small>
              <h3>{portfolioCopy.leadership12}</h3>
              <p>{portfolioCopy.leadership13}</p>
            </div>
          </article>
          <article className="work-card">
            <div className="copy">
              <small>{portfolioCopy.leadership14}</small>
              <h3>{portfolioCopy.leadership15}</h3>
              <p>{portfolioCopy.leadership16}</p>
            </div>
          </article>
        </div>
        <div style={{ height: "32px" }}></div>
        <div className="section-head">
          <div>
            <div className="section-no">{portfolioCopy.leadership17}</div>
            <h2 style={{ fontSize: "32px" }}>{portfolioCopy.leadership18}</h2>
          </div>
          <p className="section-intro">{portfolioCopy.leadership19}</p>
        </div>
        <div className="compact-list">
          <div className="compact-item">
            <strong>{portfolioCopy.leadership20}</strong>
            <span>{portfolioCopy.leadership21}</span>
          </div>
          <div className="compact-item">
            <strong>{portfolioCopy.leadership22}</strong>
            <span>{portfolioCopy.leadership23}</span>
          </div>
          <div className="compact-item">
            <strong>{portfolioCopy.leadership24}</strong>
            <span>{portfolioCopy.leadership25}</span>
          </div>
          <div className="compact-item">
            <strong>{portfolioCopy.leadership26}</strong>
            <span>{portfolioCopy.leadership27}</span>
          </div>
          <div className="compact-item">
            <strong>{portfolioCopy.leadership28}</strong>
            <span>{portfolioCopy.leadership29}</span>
          </div>
          <div className="compact-item">
            <strong>{portfolioCopy.leadership30}</strong>
            <span>{portfolioCopy.leadership31}</span>
          </div>
          <div className="compact-item">
            <strong>{portfolioCopy.leadership32}</strong>
            <span>{portfolioCopy.leadership33}</span>
          </div>
          <div className="compact-item">
            <strong>{portfolioCopy.leadership34}</strong>
            <span>{portfolioCopy.leadership35}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
