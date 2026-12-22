import { portfolioCopy } from "@/data/portfolio";
export default function Capabilities() {
  return (
    <section className="section" id="expertise" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-no">{portfolioCopy.capabilities1}</div>
            <h2>{portfolioCopy.capabilities2}</h2>
          </div>
          <p className="section-intro">{portfolioCopy.capabilities3}</p>
        </div>
        <div className="skill-groups">
          <div className="skill-group">
            <h3>{portfolioCopy.capabilities4}</h3>
            <div className="chips">
              <span className="chip">{portfolioCopy.capabilities5}</span>
              <span className="chip">{portfolioCopy.capabilities6}</span>
              <span className="chip">{portfolioCopy.capabilities7}</span>
              <span className="chip">{portfolioCopy.capabilities8}</span>
              <span className="chip">{portfolioCopy.capabilities9}</span>
              <span className="chip">{portfolioCopy.capabilities10}</span>
              <span className="chip">{portfolioCopy.capabilities11}</span>
              <span className="chip">{portfolioCopy.capabilities12}</span>
            </div>
          </div>
          <div className="skill-group">
            <h3>{portfolioCopy.capabilities13}</h3>
            <div className="chips">
              <span className="chip">{portfolioCopy.capabilities14}</span>
              <span className="chip">{portfolioCopy.capabilities15}</span>
              <span className="chip">{portfolioCopy.capabilities16}</span>
              <span className="chip">{portfolioCopy.capabilities17}</span>
              <span className="chip">{portfolioCopy.capabilities18}</span>
              <span className="chip">{portfolioCopy.capabilities19}</span>
            </div>
          </div>
          <div className="skill-group">
            <h3>{portfolioCopy.capabilities20}</h3>
            <div className="chips">
              <span className="chip">{portfolioCopy.capabilities21}</span>
              <span className="chip">{portfolioCopy.capabilities22}</span>
              <span className="chip">{portfolioCopy.capabilities23}</span>
              <span className="chip">{portfolioCopy.capabilities24}</span>
              <span className="chip">{portfolioCopy.capabilities25}</span>
              <span className="chip">{portfolioCopy.capabilities26}</span>
            </div>
          </div>
          <div className="skill-group">
            <h3>{portfolioCopy.capabilities27}</h3>
            <div className="chips">
              <span className="chip">{portfolioCopy.capabilities28}</span>
              <span className="chip">{portfolioCopy.capabilities29}</span>
              <span className="chip">{portfolioCopy.capabilities30}</span>
              <span className="chip">{portfolioCopy.capabilities31}</span>
              <span className="chip">{portfolioCopy.capabilities32}</span>
              <span className="chip">{portfolioCopy.capabilities33}</span>
              <span className="chip">{portfolioCopy.capabilities34}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
