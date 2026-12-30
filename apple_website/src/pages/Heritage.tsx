import { useEffect, useRef, useState } from "react";
import graysonBrothers from "../assets/imgs/The grayson brothers.png";
import theOtherBrothers from "../assets/imgs/the other graysons.png";

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

/** Neutral inline placeholder. Replace `image` with your own asset path or URL. */
const placeholder = (year: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="#f4f2ee"/><text x="600" y="430" text-anchor="middle" font-family="Georgia, serif" font-size="96" fill="#a8905c">${year}</text></svg>`,
  )}`;

// Edit historical events here.
const heritageEvents: TimelineEvent[] = [
  {
    year: "1987",
    title: "Humble Beginnings",
    description:
      "In 1987, the Grayson brothers inherited a considerable estate following the passing of their grandfather.\nThe estate consisted of a semi-detached house, a chest freezer and £740.From these modest beginnings, an empire was born.",
    image: graysonBrothers,
    imageAlt: "The Grayson brothers",
  },
  {
    year: "1988",
    title: "The Founding of House of Grayson",
    description:
      "House of Grayson was founded by three brothers: Reginald, Archibald and Montgomery. United by their passion for quality beef, they embarked upon an extraordinary culinary journey. \nThere were, in fact, seven Grayson brothers. However, following extensive market research, it was determined that three brothers conveyed a stronger brand identity. The remaining four were informed by post.",
    image: theOtherBrothers,
    imageAlt: "The other brothers",
  },
  {
    year: "1991",
    title: "A New Atelier",
    description:
      "Placeholder text about moving into a new workshop and growing the team of artisans.",
    image: placeholder("1991"),
    imageAlt: "Placeholder image for 1991",
  },
  {
    year: "1993",
    title: "Beyond Borders",
    description:
      "Placeholder text about international expansion and the first stores abroad.",
    image: placeholder("1993"),
    imageAlt: "Placeholder image for 1993",
  },
  {
    year: "1998",
    title: "Refining the Craft",
    description:
      "Placeholder text about innovation in materials and techniques while honouring tradition.",
    image: placeholder("1998"),
    imageAlt: "Placeholder image for 1998",
  },
  {
    year: "2007",
    title: "A Modern Era",
    description:
      "Placeholder text about a defining new chapter and the vision for the years ahead.",
    image: placeholder("2007"),
    imageAlt: "Placeholder image for 2007",
  },
];

export function Timeline({ events }: { events: TimelineEvent[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState<ReadonlySet<number>>(new Set());
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const chapters = chapterRefs.current.slice(0, events.length);

    // A thin band near the middle of the viewport decides the active chapter.
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number((entry.target as HTMLElement).dataset.index));
          }
        });
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );

    // Reveals each chapter once as it enters the viewport.
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number((entry.target as HTMLElement).dataset.index);
          setVisible((previous) => new Set(previous).add(index));
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );

    chapters.forEach((chapter) => {
      if (!chapter) return;
      activeObserver.observe(chapter);
      revealObserver.observe(chapter);
    });

    return () => {
      activeObserver.disconnect();
      revealObserver.disconnect();
    };
  }, [events]);

  // Keep the active year centred in the horizontal mobile bar.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[activeIndex] as HTMLElement | undefined;
    if (!list || !item) return;
    list.scrollTo({
      left: item.offsetLeft - (list.clientWidth - item.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [activeIndex]);

  const scrollToChapter = (index: number) => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    chapterRefs.current[index]?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-6 md:grid md:grid-cols-[10rem_1fr] md:gap-16 lg:gap-24">
      <nav
        aria-label="Timeline years"
        className="sticky top-16 z-10 -mx-6 border-b border-grayson-ivory/10 bg-grayson-black/95 backdrop-blur md:top-32 md:mx-0 md:self-start md:border-b-0 md:bg-transparent"
      >
        <ol
          ref={listRef}
          className="relative flex overflow-x-auto px-4 [scrollbar-width:none] md:flex-col md:overflow-visible md:border-l md:border-grayson-ivory/10 md:px-0"
        >
          {events.map((event, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={event.year} className="shrink-0">
                <button
                  type="button"
                  onClick={() => scrollToChapter(index)}
                  aria-current={isActive ? "step" : undefined}
                  className={`relative cursor-pointer border-b-2 px-4 py-4 font-grayson tracking-widest transition-all duration-500 focus-visible:outline-2 focus-visible:outline-grayson-gold md:-ml-px md:border-b-0 md:border-l-2 md:px-6 ${
                    isActive
                      ? "border-grayson-gold text-2xl text-grayson-ivory"
                      : "border-transparent text-lg text-grayson-ivory/70 hover:text-grayson-ivory"
                  }`}
                >
                  {event.year}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="pb-[30vh]">
        {events.map((event, index) => (
          <article
            key={event.year}
            ref={(element) => {
              chapterRefs.current[index] = element;
            }}
            data-index={index}
            aria-labelledby={`chapter-${event.year}`}
            className={`min-h-[70vh] scroll-mt-32 py-16 transition-all duration-1000 ease-out motion-reduce:transition-none md:py-24 ${
              visible.has(index)
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0 motion-reduce:translate-y-0"
            }`}
          >
            <p className="mb-3 text-sm tracking-[0.3em] text-grayson-gold">
              {event.year}
            </p>
            <h2
              id={`chapter-${event.year}`}
              className="mb-8 font-serif text-3xl font-light md:text-5xl"
            >
              {event.title}
            </h2>
            <img
              src={event.image}
              alt={event.imageAlt}
              className="mb-8 aspect-[3/2] w-full object-cover"
            />
            <p className="max-w-prose text-base leading-8 text-grayson-ivory/70 md:text-lg">
              {event.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Heritage() {
  return (
    <main className="bg-grayson-black text-grayson-ivory">
      <header className="px-6 pt-32 pb-16 text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.4em] text-grayson-gold">
          Since 1985
        </p>
        <h1 className="font-grayson text-5xl font-light md:text-7xl">
          Our Heritage
        </h1>
        <p className="mt-4">
          Built upon family. Defined by excellence. Complicated by Montgomery.
        </p>
        <div className="mx-auto mt-8 h-px w-16 bg-grayson-gold" />
      </header>
      <Timeline events={heritageEvents} />
    </main>
  );
}
