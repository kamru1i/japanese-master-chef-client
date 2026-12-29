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
  { src: food07, alt: "Artisanal Japanese sushi selection", span: "lg:row-span-2" },
  { src: food02, alt: "Freshly prepared nigiri platter", span: "lg:col-span-2" },
  { src: food03, alt: "Traditional sashimi dish", span: "" },
  { src: food04, alt: "Glazed grilled Japanese specialty", span: "" },
  { src: food06, alt: "Chef tasting table arrangement", span: "lg:col-span-2" },
  { src: food05, alt: "Steaming bowl of Japanese noodles", span: "lg:row-span-2" },
  { src: food01, alt: "Crispy tempura assortment", span: "" },
  { src: food08, alt: "Delicate maki sushi rolls", span: "" },
  { src: food09, alt: "Hand-crafted seasonal appetizer", span: "" },
  { src: food10, alt: "Gourmet Japanese dining course", span: "" },
  { src: food11, alt: "Signature plated Japanese dessert", span: "" },
];

const FoodGallery = () => {
  return (
    <section className="px-6 lg:px-24 xl:px-40 mt-24 lg:mt-32">
      <h2 className="text-center font-extrabold text-3xl lg:text-5xl">
        Food Gallery
      </h2>
      <hr className="border-t-2 border-base-300 w-28 mx-auto mt-4" />
      <p className="text-lg mt-6 max-w-2xl mx-auto text-center text-base-content/75 mb-14">
        In our Food Gallery, each image tells a story, capturing the essence of
        Japanese cuisine and showcasing the meticulous attention to detail that
        goes into every dish.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[240px]">
        {GALLERY_ITEMS.map((item, index) => (
          <div
            key={index}
            className={`overflow-hidden rounded-2xl shadow-lg bg-base-200 ${item.span}`}
          >
            <img
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              src={item.src}
              alt={item.alt}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FoodGallery;
