import img1 from "../../assets/recipe/recipe01.jpg";
import img2 from "../../assets/recipe/recipe02.jpeg";
import img3 from "../../assets/recipe/recipe03.jpg";

const SPECIAL_RECIPES = [
  {
    id: "tonkotsu-ramen",
    title: "Tonkotsu Ramen",
    image: img1,
    featured: true,
    description:
      "Rich slow-simmered broth paired with springy noodles, marinated egg, and tender roasted toppings crafted for deep umami balance.",
  },
  {
    id: "kaiseki-tasting",
    title: "Seasonal Kaiseki",
    image: img2,
    featured: false,
    description:
      "Delicate multi-course dishes honoring Japan's four seasons with fresh seafood, pickled vegetables, and artful ceramic plating.",
  },
  {
    id: "omakase-platter",
    title: "Omakase Platter",
    image: img3,
    featured: false,
    description:
      "A chef-curated dining experience showcasing melt-in-your-mouth sashimi, warm seasoned rice, and precision knife work.",
  },
];

const Recipes = () => {
  return (
    <section className="px-6 lg:px-24 xl:px-40 text-center mt-24 lg:mt-32">
      <h2 className="font-extrabold text-3xl lg:text-5xl text-center">
        Our Special Recipes
      </h2>
      <hr className="border-t-2 border-base-300 w-32 mx-auto mt-4" />
      <p className="text-lg mt-6 max-w-2xl mx-auto text-center text-base-content/75 mb-14">
        Japanese cuisine is an artful harmony of flavors, colors, and textures,
        where every dish is a testament to simplicity, precision, and the beauty
        of nature.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {SPECIAL_RECIPES.map((item) => (
          <div key={item.id} className="relative pt-24 flex flex-col">
            <img
              loading="lazy"
              className="w-44 h-44 object-cover rounded-full absolute top-0 left-1/2 -translate-x-1/2 z-10 border-4 border-base-100 shadow-lg"
              src={item.image}
              alt={item.title}
            />
            <div
              className={`card w-full flex-1 pt-24 pb-8 px-6 shadow-xl border ${
                item.featured
                  ? "bg-black text-white border-gray-800"
                  : "bg-base-100 text-base-content border-base-200"
              }`}
            >
              <div className="flex flex-col items-center justify-center gap-4">
                <span
                  className={`rounded-full font-bold text-lg py-2 px-5 ${
                    item.featured
                      ? "bg-white text-black"
                      : "bg-black text-white"
                  }`}
                >
                  {item.title}
                </span>
                <p
                  className={`leading-relaxed ${
                    item.featured ? "text-gray-300" : "text-base-content/75"
                  }`}
                >
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Recipes;
