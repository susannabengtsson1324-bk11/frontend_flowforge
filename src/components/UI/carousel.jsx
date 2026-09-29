import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import useEmblaCarousel from "embla-carousel-react";

const CarouselContext = createContext(null);

function useCarousel() {
  const context = useContext(CarouselContext);

  if (!context) {
    throw new Error("Carousel controls must be used inside <Carousel>.");
  }

  return context;
}

const joinClasses = (...classes) => classes.filter(Boolean).join(" ");

const Carousel = forwardRef(function Carousel(
  {
    orientation = "horizontal",
    opts,
    plugins,
    setApi,
    className,
    children,
    onKeyDownCapture,
    ...props
  },
  ref,
) {
  const [carouselRef, api] = useEmblaCarousel(
    { ...opts, axis: orientation === "horizontal" ? "x" : "y" },
    plugins,
  );
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollState = useCallback((emblaApi) => {
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, []);

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = useCallback(() => api?.scrollNext(), [api]);

  const handleKeyDown = useCallback(
    (event) => {
      onKeyDownCapture?.(event);
      if (event.defaultPrevented) return;

      if (orientation === "horizontal" && event.key === "ArrowLeft") {
        event.preventDefault();
        scrollPrev();
      } else if (orientation === "horizontal" && event.key === "ArrowRight") {
        event.preventDefault();
        scrollNext();
      } else if (orientation === "vertical" && event.key === "ArrowUp") {
        event.preventDefault();
        scrollPrev();
      } else if (orientation === "vertical" && event.key === "ArrowDown") {
        event.preventDefault();
        scrollNext();
      }
    },
    [onKeyDownCapture, orientation, scrollPrev, scrollNext],
  );

  useEffect(() => {
    if (!api) return;

    updateScrollState(api);
    api.on("select", updateScrollState);
    api.on("reInit", updateScrollState);

    return () => {
      api.off("select", updateScrollState);
      api.off("reInit", updateScrollState);
    };
  }, [api, updateScrollState]);

  useEffect(() => {
    setApi?.(api);
  }, [api, setApi]);

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        orientation,
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        ref={ref}
        className={joinClasses("flowforge-carousel", className)}
        onKeyDownCapture={handleKeyDown}
        role="region"
        aria-roledescription="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
});

const CarouselContent = forwardRef(function CarouselContent(
  { className, ...props },
  ref,
) {
  const { carouselRef, orientation } = useCarousel();

  return (
    <div
      ref={carouselRef}
      className="flowforge-carousel__viewport"
      data-orientation={orientation}
    >
      <div
        ref={ref}
        className={joinClasses("flowforge-carousel__track", className)}
        data-orientation={orientation}
        {...props}
      />
    </div>
  );
});

const CarouselItem = forwardRef(function CarouselItem(
  { className, ...props },
  ref,
) {
  const { orientation } = useCarousel();

  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      className={joinClasses("flowforge-carousel__slide", className)}
      data-orientation={orientation}
      {...props}
    />
  );
});

const CarouselPrevious = forwardRef(function CarouselPrevious(
  { className, onClick, ...props },
  ref,
) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();

  return (
    <button
      ref={ref}
      type="button"
      className={joinClasses(
        "flowforge-carousel__control",
        "flowforge-carousel__control--previous",
        className,
      )}
      data-orientation={orientation}
      aria-label="Previous slide"
      disabled={!canScrollPrev}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) scrollPrev();
      }}
      {...props}
    >
      <span aria-hidden="true">
        {orientation === "horizontal" ? "←" : "↑"}
      </span>
    </button>
  );
});

const CarouselNext = forwardRef(function CarouselNext(
  { className, onClick, ...props },
  ref,
) {
  const { orientation, scrollNext, canScrollNext } = useCarousel();

  return (
    <button
      ref={ref}
      type="button"
      className={joinClasses(
        "flowforge-carousel__control",
        "flowforge-carousel__control--next",
        className,
      )}
      data-orientation={orientation}
      aria-label="Next slide"
      disabled={!canScrollNext}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) scrollNext();
      }}
      {...props}
    >
      <span aria-hidden="true">
        {orientation === "horizontal" ? "→" : "↓"}
      </span>
    </button>
  );
});

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
};