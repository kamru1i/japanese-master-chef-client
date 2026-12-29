import { Link } from "react-router-dom";
import sabaFallback from "../../assets/food-gallery/food04.jpg";
import maguroFallback from "../../assets/food-gallery/food02.jpg";
import codFallback from "../../assets/food-gallery/food06.jpg";

const NEWS_ITEMS = [
  {
    id: "maguro-nigiri",
    title: "Maguro Nigiri",
    image:
      "https://a.cdn-hotels.com/gdcs/production162/d1605/dda6f9f9-ab51-4502-a8fb-7a5ac7f4be3f.jpg",
    fallback: maguroFallback,
    alt: "Maguro Nigiri sushi",
    summary:
      "Form the sushi rice into oblong shapes. Top each rice ball with a slice of tuna. Serve with wasabi and pickled ginger.",
    to: "/chef/chef001TakashiSaito",
  },
  {
    id: "saba-nitsuke",
    title: "Saba Nitsuke",
    image: sabaFallback,
    fallback: sabaFallback,
    alt: "Simmered Saba Nitsuke mackerel",
    summary:
      "Cut the mackerel into serving-size pieces. Combine soy sauce, sake, mirin, and ginger in a pot and simmer gently.",
    to: "/chef/chef002YoshihiroMurata",
  },
  {
    id: "black-cod-miso",
    title: "Black Cod Miso",
    image:
      "https://top.his-usa.com/destination-japan/up_img/cke/imgs/20171122/sushi.jpg",
    fallback: codFallback,
    alt: "Black Cod Miso Japanese dish",
    summary:
      "Mix white miso paste, mirin, sake, and sugar to make the marinade. Marinate the black cod for at least 24 hours.",
    to: "/chef/chef003NobuMatsuhisa",
  },
];

const News = () => {
  return (
    <section className="mt-24 lg:mt-32">
      <h2 className="text-center font-extrabold text-3xl lg:text-5xl">
        Recent News
      </h2>
      <hr className="border-t-2 border-base-300 w-28 mx-auto mt-4" />
      <p className="text-lg mt-6 max-w-2xl mx-auto text-center text-base-content/75 mb-14">
        Stay up to date with the latest recipe highlights from the culinary
        world, bringing you fresh inspiration from master kitchens.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {NEWS_ITEMS.map((item) => (
          <article
            key={item.id}
            className="card w-full bg-base-100 border border-base-300 shadow-lg overflow-hidden"
          >
            <figure className="h-60 w-full overflow-hidden bg-base-200">
              <img
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                src={item.image}
                alt={item.alt}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = item.fallback;
                }}
              />
            </figure>
            <div className="card-body">
              <h3 className="card-title flex items-center justify-between">
                <span>{item.title}</span>
                <span className="badge badge-secondary">NEW</span>
              </h3>
              <p className="text-base-content/75 leading-relaxed">
                {item.summary}
              </p>
              <div className="card-actions justify-end mt-2">
                <Link
                  to={item.to}
                  className="badge badge-outline hover:badge-neutral px-3 py-3 transition-colors"
                >
                  Read More
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default News;
