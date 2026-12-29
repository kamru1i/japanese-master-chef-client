import { useState } from "react";
import { FaMapMarkerAlt, FaRegThumbsUp, FaStar, FaThumbsUp } from "react-icons/fa";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { postJson } from "../../config/api";

const FALLBACK_IMAGE = "/banner-bg.jpg";
const LIKED_CHEFS_KEY = "jmc_liked_chefs";

function readLikedChefs() {
  try {
    const raw = localStorage.getItem(LIKED_CHEFS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLikedChefs(ids) {
  try {
    localStorage.setItem(LIKED_CHEFS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }
}

const ChefCard = ({ chef }) => {
  const {
    chefId,
    picture,
    name,
    specialty,
    region,
    michelin_stars = 0,
    experience_years,
    num_recipes,
    likes,
  } = chef;

  const [likeCount, setLikeCount] = useState(Number(likes) || 0);
  const [liked, setLiked] = useState(() => readLikedChefs().includes(chefId));
  const [liking, setLiking] = useState(false);

  const handleToggleLike = async () => {
    if (liking) return;
    const action = liked ? "unlike" : "like";
    setLiking(true);
    try {
      const result = await postJson(`/allChefData/${encodeURIComponent(chefId)}/like`, {
        action,
      });
      setLikeCount(Number(result.likes) || likeCount);
      const nextLiked = !liked;
      setLiked(nextLiked);
      const current = readLikedChefs();
      saveLikedChefs(
        nextLiked
          ? Array.from(new Set([...current, chefId]))
          : current.filter((item) => item !== chefId)
      );
      toast.success(nextLiked ? `Liked Chef ${name}!` : `Unliked Chef ${name}`);
    } catch {
      toast.error("Could not update like right now.");
    } finally {
      setLiking(false);
    }
  };

  return (
    <article className="card w-full bg-base-100 border border-base-300 shadow-lg hover:shadow-xl transition-shadow duration-200 overflow-hidden">
      <figure className="relative h-72 w-full overflow-hidden bg-base-200">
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
        {michelin_stars > 0 && (
          <span className="absolute top-3 left-3 badge badge-secondary gap-1 font-bold shadow">
            {Array.from({ length: michelin_stars }, (_, idx) => (
              <FaStar key={idx} className="text-[10px]" aria-hidden="true" />
            ))}
            <span>Michelin</span>
          </span>
        )}
        {specialty && (
          <span className="absolute bottom-3 left-3 badge bg-black/75 text-white border-0 font-medium">
            {specialty}
          </span>
        )}
      </figure>
      <div className="card-body">
        <h3 className="card-title text-xl font-bold">{name}</h3>
        {region && (
          <p className="inline-flex items-center gap-1.5 text-sm text-base-content/70">
            <FaMapMarkerAlt className="text-secondary" aria-hidden="true" />
            <span>{region}</span>
          </p>
        )}
        <div className="text-sm space-y-1 text-base-content/85 mt-1">
          <p>
            Experience:{" "}
            <span className="font-semibold">{experience_years} years</span>
          </p>
          <p>
            Total recipes: <span className="font-semibold">{num_recipes}</span>
          </p>
        </div>

        <div className="card-actions items-center justify-between pt-4 mt-auto border-t border-base-300">
          <button
            type="button"
            disabled={liking}
            onClick={handleToggleLike}
            aria-pressed={liked}
            aria-label={liked ? `Unlike ${name}` : `Like ${name}`}
            className={`btn btn-ghost btn-sm gap-2 cursor-pointer ${
              liked ? "text-accent" : "text-base-content/80"
            }`}
          >
            {liked ? (
              <FaThumbsUp className="text-lg" aria-hidden="true" />
            ) : (
              <FaRegThumbsUp className="text-lg" aria-hidden="true" />
            )}
            <span className="text-base font-bold">
              {likeCount.toLocaleString()}
            </span>
          </button>
          <Link to={`/chef/${chefId}`} className="btn btn-primary btn-sm px-4">
            View Recipes
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ChefCard;
