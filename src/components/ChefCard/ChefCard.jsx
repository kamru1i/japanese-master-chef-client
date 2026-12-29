import { FaRegThumbsUp } from "react-icons/fa";
import { Link } from "react-router-dom";

const FALLBACK_IMAGE = "/banner-bg.jpg";

const ChefCard = ({ chef }) => {
  const { chefId, picture, name, experience_years, num_recipes, likes } = chef;

  return (
    <article className="card w-full bg-base-100 border border-base-300 shadow-lg hover:shadow-xl transition-shadow duration-200 overflow-hidden">
      <figure className="h-72 w-full overflow-hidden bg-base-200">
        <img
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-105"
          src={picture || FALLBACK_IMAGE}
          alt={name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </figure>
      <div className="card-body">
        <h3 className="card-title text-xl font-bold">{name}</h3>
        <p className="text-base-content/80">
          Experience: <span className="font-semibold">{experience_years}</span>{" "}
          years
        </p>
        <p className="text-base-content/80">
          Total recipes: <span className="font-semibold">{num_recipes}</span>
        </p>

        <div className="card-actions items-center justify-between pt-4 mt-auto border-t border-base-200">
          <p className="inline-flex items-center gap-2 text-base-content/80">
            <FaRegThumbsUp className="text-xl text-primary" aria-hidden="true" />
            <span className="text-base font-bold">
              {Number(likes).toLocaleString()}
            </span>
          </p>
          <Link
            to={`/chef/${chefId}`}
            className="px-4 py-2.5 text-white text-base font-semibold rounded-lg bg-gray-900 border border-gray-900 hover:bg-transparent hover:text-gray-900 transition-colors duration-150"
          >
            View Recipes
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ChefCard;
