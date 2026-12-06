import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useState, type KeyboardEvent } from "react";
import type { Project } from "./projectDetails";
import ProjectLinks, { type ProjectProps } from "./ProjectLinks";
import "./carousel.css";

interface ProjectCarouselProps {
  projects: readonly Project[];
  onReadme: ProjectProps["onReadme"];
}

interface SlideProps extends ProjectProps {
  isCurrent: boolean;
  onSelect: () => void;
}

function Slide({ project, isCurrent, onSelect, onReadme }: SlideProps) {
  return (
    // Clicking a neighbour is a shortcut. The buttons below do the same job.
    <li
      className={isCurrent ? "slide is-current" : "slide"}
      onClick={isCurrent ? undefined : onSelect}
    >
      <article inert={!isCurrent}>
        <a
          className="slide-image"
          href={project.liveUrl ?? project.url ?? undefined}
          target="_blank"
          rel="noopener noreferrer"
          draggable={false}
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src={project.shot}
            alt=""
            width={1280}
            height={800}
            decoding="async"
            draggable={false}
          />
        </a>
        <div className="slide-text">
          <div>
            <h3>{project.title}</h3>
            <p>{project.line}</p>
          </div>
          <ProjectLinks project={project} onReadme={onReadme} />
        </div>
      </article>
    </li>
  );
}

/**
 * The bar under the current project fills up, and the carousel moves on when
 * it's full. Hovering, keyboard focus and the pause button all stop the bar, so
 * they stop the carousel too. With reduced motion there is no bar animation, so
 * it only moves when asked.
 */
export default function ProjectCarousel({
  projects,
  onReadme,
}: ProjectCarouselProps) {
  const [viewport, carousel] = useEmblaCarousel({ loop: true, duration: 38 });
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!carousel) return;
    const update = () => setCurrent(carousel.selectedScrollSnap());
    carousel.on("select", update).on("reInit", update);
    return () => {
      carousel.off("select", update).off("reInit", update);
    };
  }, [carousel]);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") carousel?.scrollPrev();
    if (event.key === "ArrowRight") carousel?.scrollNext();
  };

  return (
    <section
      className={isPaused ? "carousel is-paused" : "carousel"}
      aria-roledescription="carousel"
      aria-label="Projects with pictures"
      onKeyDown={handleKeyDown}
    >
      <div className="carousel-viewport" ref={viewport}>
        <ul>
          {projects.map((project, index) => (
            <Slide
              key={project.id}
              project={project}
              isCurrent={index === current}
              onSelect={() => carousel?.scrollTo(index)}
              onReadme={onReadme}
            />
          ))}
        </ul>
      </div>

      <div className="carousel-controls">
        <button
          type="button"
          aria-label="Previous project"
          onClick={() => carousel?.scrollPrev()}
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <div className="carousel-bars">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              aria-label={`Show ${project.title}`}
              aria-current={index === current}
              onClick={() => carousel?.scrollTo(index)}
            >
              <span onAnimationEnd={() => carousel?.scrollNext()} />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Next project"
          onClick={() => carousel?.scrollNext()}
        >
          <ArrowRight aria-hidden="true" />
        </button>
        <button
          type="button"
          className="carousel-pause"
          aria-label={isPaused ? "Play the carousel" : "Pause the carousel"}
          onClick={() => setIsPaused(paused => !paused)}
        >
          {isPaused ? (
            <Play aria-hidden="true" />
          ) : (
            <Pause aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
