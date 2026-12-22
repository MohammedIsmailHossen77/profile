import Image from "next/image";
import { portfolioCopy } from "@/data/portfolio";
import { journalPhotos } from "@/data/photos";
export default function PhotoJournal() {
  return (
    <section className="section journal-section" id="gallery" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="section-no">{portfolioCopy.photoJournal1}</div>
            <h2>
              {portfolioCopy.photoJournal2}
              <br />
              {portfolioCopy.photoJournal3}
            </h2>
          </div>
          <p className="section-intro">{portfolioCopy.photoJournal4}</p>
        </div>
        <div className="journal-grid">
          {journalPhotos.map((photo, index) => (
            <figure
              className={`journal-card journal-card-${index + 1}`}
              key={photo.image.src}
            >
              <div className="journal-image">
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  placeholder="blur"
                  sizes={
                    index === 6
                      ? "(max-width: 1200px) 100vw, 1160px"
                      : "(max-width: 620px) 100vw, (max-width: 850px) 50vw, 580px"
                  }
                />
              </div>
              <figcaption>
                <div className="journal-meta">
                  <span>{photo.category}</span>
                  <span>0{index + 1}</span>
                </div>
                <h3>{photo.title}</h3>
                <p>{photo.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
