import { FaBookOpen, FaClock, FaMapMarkerAlt, FaRegThumbsUp, FaStar } from "react-icons/fa";
import NavBar from "../../pages/shared/Navbar/NavBar";

const FALLBACK_IMAGE = "/banner-bg.jpg";

const BannerForChef = ({ data }) => {
  if (!data) {
    return (
      <section className="px-6 lg:px-24 xl:px-40 pt-10 pb-12 bg-gray-950 text-white">
        <NavBar variant="dark" />
      </section>
    );
  }

  const {
    picture,
    name = "Master Chef",
    specialty = "",
    region = "",
    michelin_stars = 0,
    description = "",
    likes = 0,
    num_recipes = 0,
    experience_years = 0,
  } = data;

  return (
    <section className="px-6 lg:px-24 xl:px-40 pt-10 pb-20 bg-gray-950 text-white">
      <NavBar variant="dark" />
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        <img
          className="w-56 h-56 lg:w-72 lg:h-72 object-cover object-top rounded-full shrink-0 border-4 border-white/20 shadow-2xl"
          src={picture || FALLBACK_IMAGE}
          alt={name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
        <div className="text-center lg:text-left max-w-2xl">
          <div className="flex flex-wrap justify-center lg:justify-start items-center gap-2 mb-3">
            <span className="uppercase tracking-[0.18em] text-xs font-semibold text-amber-400">
              {specialty || "Featured Master Chef"}
            </span>
            {michelin_stars > 0 && (
              <span className="badge badge-secondary badge-sm gap-1 font-bold">
                {Array.from({ length: michelin_stars }, (_, idx) => (
                  <FaStar key={idx} className="text-[10px]" aria-hidden="true" />
                ))}
                Michelin
              </span>
            )}
          </div>
          <h1 className="font-extrabold text-3xl lg:text-5xl mb-3">{name}</h1>
          {region && (
            <p className="inline-flex items-center gap-1.5 text-sm text-gray-300 mb-5">
              <FaMapMarkerAlt className="text-amber-400" aria-hidden="true" />
              {region}
            </p>
          )}
          <p className="leading-relaxed text-lg text-gray-300 mb-8">
            {description}
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 text-sm sm:text-base">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10">
              <FaRegThumbsUp className="text-amber-400" aria-hidden="true" />
              {Number(likes).toLocaleString()} Likes
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10">
              <FaBookOpen className="text-amber-400" aria-hidden="true" />
              {num_recipes} Recipes
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10">
              <FaClock className="text-amber-400" aria-hidden="true" />
              {experience_years} Years Experience
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerForChef;
