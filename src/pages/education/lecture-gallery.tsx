import LectureCard from './lecture-card';
import { PACKS_DATES } from './packs-data';
import type { Lecture } from './lecture';

interface LectureGalleryProps {
  /** New Year bundles, shown larger above the lectures. */
  packs: Lecture[];
  lectures: Lecture[];
  onDetailsClick: (lecture: Lecture, position: number) => void;
  onBuyClick: (lecture: Lecture) => void;
}

/**
 * Columns the gallery is laid out in on desktop. Cards wrap onto new rows past
 * this, so adding lectures needs no code change — but the modal's zoom-in
 * animation is keyed per column, so it still needs to know the count.
 */
const COLUMNS = 4;

/** Packs sit three to a row; these are the lecture columns nearest to each. */
const PACK_POSITIONS = [0, 1, 3];

/** The packs, then every lecture at once: a left-aligned grid that wraps as the list grows. */
function LectureGallery({ packs, lectures, onDetailsClick, onBuyClick }: LectureGalleryProps) {
  return (
    <div className="lecture-gallery-outer">
      <div className="lecture-gallery-mobile-title">ОБУЧЕНИЕ</div>

      <h2 className="lecture-gallery-title">ЛЕКЦИИ</h2>

      <div className="lecture-gallery-wrapper">
        {packs.length > 0 && (
          <section className="lecture-packs" aria-labelledby="lecture-packs-dates">
            <h3 id="lecture-packs-dates" className="lecture-packs-dates">
              {PACKS_DATES}
            </h3>
            <div className="lecture-packs-cards">
              {packs.map((pack, index) => (
                <LectureCard
                  key={pack.id}
                  lecture={pack}
                  onDetailsClick={() =>
                    onDetailsClick(pack, PACK_POSITIONS[index % PACK_POSITIONS.length])
                  }
                  onBuyClick={() => onBuyClick(pack)}
                />
              ))}
            </div>
          </section>
        )}

        <div className="lecture-gallery-cards">
          {lectures.map((lecture, index) => (
            <LectureCard
              key={lecture.id}
              lecture={lecture}
              onDetailsClick={() => onDetailsClick(lecture, index % COLUMNS)}
              onBuyClick={() => onBuyClick(lecture)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default LectureGallery;
