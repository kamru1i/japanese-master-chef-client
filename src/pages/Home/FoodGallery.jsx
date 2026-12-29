import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaExpand, FaTimes } from "react-icons/fa";
import food01 from "../../assets/food-gallery/food01.jpg";
import food02 from "../../assets/food-gallery/food02.jpg";
import food03 from "../../assets/food-gallery/food03.jpg";
import food04 from "../../assets/food-gallery/food04.jpg";
import food05 from "../../assets/food-gallery/food05.jpg";
import food06 from "../../assets/food-gallery/food06.jpg";
import food07 from "../../assets/food-gallery/food07.jpg";
import food08 from "../../assets/food-gallery/food08.jpg";
import food09 from "../../assets/food-gallery/food09.jpg";
import food10 from "../../assets/food-gallery/food10.jpg";
import food11 from "../../assets/food-gallery/food11.jpg";

const GALLERY_ITEMS = [
  {
    src: food07,
    title: "Omakase Sushi Selection",
    origin: "Ginza, Tokyo",
    description: "Chef-selected seasonal nigiri paired with aged red vinegar shari.",
    span: "lg:row-span-2",
  },
  {
    src: food02,
    title: "Nigiri Flight Platter",
    origin: "Tsukiji Tradition",
    description: "Hand-pressed bluefin tuna, salmon belly, and whitefish cuts.",
    span: "lg:col-span-2",
  },
  {
    src: food03,
    title: "Seasonal Sashimi",
    origin: "Hokkaido Coast",
    description: "Razor-sliced ocean delicacies served chilled with fresh wasabi.",
    span: "",
  },
  {
    src: food04,
    title: "Glazed Saba Nitsuke",
    origin: "Kyoto Kaiseki",
    description: "Fresh mackerel gently simmered in ginger, sake, mirin, and soy.",
    span: "",
  },
  {
    src: food06,
    title: "Kaiseki Tasting Table",
    origin: "Higashiyama, Kyoto",
    description: "Balanced seasonal courses honoring color, texture, and ceramic craft.",
    span: "lg:col-span-2",
  },
  {
    src: food05,
    title: "Artisan Ramen Bowl",
    origin: "Fukuoka Style",
    description: "Deeply simmered umami broth with springy noodles and soft-boiled egg.",
    span: "lg:row-span-2",
  },
  {
    src: food01,
    title: "Crisp Tempura Assortment",
    origin: "Edo Kitchen",
    description: "Lightly battered shrimp and seasonal garden vegetables fried to order.",
    span: "",
  },
  {
    src: food08,
    title: "Signature Maki Rolls",
    origin: "Modern Tokyo",
    description: "Balanced seaweed rolls layered with avocado, tuna, and crisp cucumber.",
    span: "",
  },
  {
    src: food09,
    title: "Seasonal Appetizer",
    origin: "Satoyama Table",
    description: "Small-plate prologue showcasing mountain herbs and citrus dressings.",
    span: "",
  },
  {
    src: food10,
    title: "Evening Dining Course",
    origin: "Minami-Aoyama",
    description: "Warmly plated modern Japanese main finished with roasted sesame glaze.",
    span: "",
  },
  {
    src: food11,
    title: "Plated Matcha Finale",
    origin: "Uji, Kyoto",
    description: "Subtle green tea bitterness balanced with silky Japanese cream.",
    span: "",
  },
];

const FoodGallery = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section className="px-6 lg:px-24 xl:px-40 mt-24 lg:mt-32">
      <h2 className="text-center font-extrabold text-3xl lg:text-5xl">
        Food Gallery
      </h2>
      <hr className="border-t-2 border-base-300 w-28 mx-auto mt-4" />
      <p className="text-lg mt-6 max-w-2xl mx-auto text-center text-base-content/75 mb-14">
        Click any dish to open our full-screen gallery viewer with tasting notes
        and regional origins.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[240px]">
        {GALLERY_ITEMS.map((item, index) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`group relative overflow-hidden rounded-2xl shadow-lg bg-base-200 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent ${item.span}`}
          >
            <img
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              src={item.src}
              alt={item.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4 text-white">
              <span className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
                {item.origin}
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-lg">{item.title}</span>
                <FaExpand className="text-sm shrink-0" aria-hidden="true" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close lightbox"
            className="btn btn-circle btn-ghost text-white absolute top-4 right-4 z-10"
          >
            <FaTimes className="text-2xl" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex(
                (prev) =>
                  (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
              );
            }}
            aria-label="Previous dish"
            className="btn btn-circle bg-white/15 border-0 text-white hover:bg-white/30 absolute left-3 sm:left-6 z-10"
          >
            <FaChevronLeft aria-hidden="true" />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.src}
              alt={activeItem.title}
              className="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <div className="text-center text-white space-y-1 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
                {activeItem.origin} • {activeIndex + 1} / {GALLERY_ITEMS.length}
              </p>
              <h3 className="text-2xl font-extrabold">{activeItem.title}</h3>
              <p className="text-sm sm:text-base text-gray-300">
                {activeItem.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
            }}
            aria-label="Next dish"
            className="btn btn-circle bg-white/15 border-0 text-white hover:bg-white/30 absolute right-3 sm:right-6 z-10"
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
};

export default FoodGallery;
