import { portfolioCopy } from "@/data/portfolio";
export default function Training() {
  return (
    <section className="section" id="training" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-no">{portfolioCopy.training1}</div>
            <h2>{portfolioCopy.training2}</h2>
          </div>
          <p className="section-intro">{portfolioCopy.training3}</p>
        </div>
        <div className="credential-list">
          <div className="credential">
            <strong>{portfolioCopy.training4}</strong>
            <span>{portfolioCopy.training5}</span>
          </div>
          <div className="credential">
            <strong>{portfolioCopy.training6}</strong>
            <span>{portfolioCopy.training7}</span>
          </div>
          <div className="credential">
            <strong>{portfolioCopy.training8}</strong>
            <span>{portfolioCopy.training9}</span>
          </div>
          <div className="credential">
            <strong>{portfolioCopy.training10}</strong>
            <span>{portfolioCopy.training11}</span>
          </div>
          <div className="credential">
            <strong>{portfolioCopy.training12}</strong>
            <span>{portfolioCopy.training13}</span>
          </div>
          <div className="credential">
            <strong>{portfolioCopy.training14}</strong>
            <span>{portfolioCopy.training15}</span>
          </div>
          <div className="credential">
            <strong>{portfolioCopy.training16}</strong>
            <span>{portfolioCopy.training17}</span>
          </div>
          <div className="credential">
            <strong>{portfolioCopy.training18}</strong>
            <span>{portfolioCopy.training19}</span>
          </div>
          <div className="credential">
            <strong>{portfolioCopy.training20}</strong>
            <span>{portfolioCopy.training21}</span>
          </div>
          <div className="credential">
            <strong>{portfolioCopy.training22}</strong>
            <span>{portfolioCopy.training23}</span>
          </div>
          <div className="credential">
            <strong>{portfolioCopy.training24}</strong>
            <span>{portfolioCopy.training25}</span>
          </div>
        </div>
        <p className="form-note" style={{ marginTop: "18px" }}>
          {portfolioCopy.training26}
        </p>
      </div>
    </section>
  );
}
