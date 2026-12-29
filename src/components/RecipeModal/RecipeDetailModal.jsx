import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBookmark,
  FaCheck,
  FaClock,
  FaDownload,
  FaRegBookmark,
  FaShareAlt,
  FaTimes,
  FaUsers,
} from "react-icons/fa";
import toast from "react-hot-toast";
import StarRating from "../common/StarRating";
import { useFavorites } from "../../providers/FavoritesContext";

function formatNumber(value) {
  if (!Number.isFinite(value)) return "";
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
}

function scaleIngredient(line, multiplier) {
  if (multiplier === 1) return line;
  const trimmed = String(line || "").trim();
  const fractionMatch = trimmed.match(/^(\d+)\s*\/\s*(\d+)(.*)$/);
  if (fractionMatch) {
    const val = (Number(fractionMatch[1]) / Number(fractionMatch[2])) * multiplier;
    return `${formatNumber(val)}${fractionMatch[3]}`;
  }
  const numMatch = trimmed.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (numMatch) {
    const val = Number(numMatch[1]) * multiplier;
    return `${formatNumber(val)}${numMatch[2]}`;
  }
  return trimmed;
}

function getSteps(recipe) {
  if (Array.isArray(recipe?.steps) && recipe.steps.length > 0) {
    return recipe.steps;
  }
  return String(recipe?.cooking_method || "")
    .split(/\s*\d+\.\s*/)
    .map((step) => step.trim())
    .filter(Boolean);
}

const MULTIPLIERS = [1, 2, 3, 4];

const RecipeDetailModal = ({ recipe, chefName, chefId, onClose }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [multiplier, setMultiplier] = useState(1);
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const [checkedSteps, setCheckedSteps] = useState({});

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  if (!recipe) return null;

  const ingredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
  const steps = getSteps(recipe);
  const baseServings = Number(recipe.servings) || 2;
  const totalTime =
    (Number(recipe.prep_time) || 0) + (Number(recipe.cook_time) || 0);
  const saved = isFavorite(recipe.recipeId);
  const preppedCount = Object.values(checkedIngredients).filter(Boolean).length;
  const completedSteps = Object.values(checkedSteps).filter(Boolean).length;
  const stepProgress =
    steps.length > 0 ? Math.round((completedSteps / steps.length) * 100) : 0;

  const handleToggleFav = () => {
    const added = toggleFavorite(recipe, {
      chefId: chefId || recipe.chefId,
      chefName: chefName || recipe.chefName,
    });
    toast.success(
      added
        ? `Added "${recipe.name}" to Saved Cookbook!`
        : `Removed "${recipe.name}" from Saved Cookbook`
    );
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/recipes?q=${encodeURIComponent(
      recipe.name
    )}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: recipe.name,
          text: `Check out ${recipe.name} on Japanese Master Chef!`,
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        toast.success("Recipe link copied to clipboard!");
      }
    } catch {
      toast.success("Share link ready in /recipes");
    }
  };

  const handleDownloadPdf = async () => {
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const pageWidth = doc.internal.pageSize.getWidth();
      const margin = 48;
      const maxWidth = pageWidth - margin * 2;
      let y = 60;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.text(recipe.name, margin, y);
      y += 24;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      const metaParts = [
        chefName || recipe.chefName ? `Chef: ${chefName || recipe.chefName}` : "",
        recipe.category ? `Category: ${recipe.category}` : "",
        recipe.difficulty ? `Difficulty: ${recipe.difficulty}` : "",
        `Servings: ${baseServings * multiplier}`,
        totalTime > 0 ? `Total Time: ${totalTime} min` : "",
      ].filter(Boolean);
      doc.text(metaParts.join("  •  "), margin, y);
      y += 22;

      doc.setDrawColor(200);
      doc.line(margin, y, pageWidth - margin, y);
      y += 26;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("Ingredients", margin, y);
      y += 20;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      ingredients.forEach((item) => {
        const lines = doc.splitTextToSize(
          `• ${scaleIngredient(item, multiplier)}`,
          maxWidth
        );
        doc.text(lines, margin, y);
        y += lines.length * 16;
      });

      y += 18;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text("Cooking Steps", margin, y);
      y += 20;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      steps.forEach((step, idx) => {
        const lines = doc.splitTextToSize(`${idx + 1}. ${step}`, maxWidth);
        if (y + lines.length * 16 > 780) {
          doc.addPage();
          y = margin;
        }
        doc.text(lines, margin, y);
        y += lines.length * 16 + 6;
      });

      const filename = `${recipe.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.pdf`;
      doc.save(filename);
      toast.success("Recipe PDF downloaded!");
    } catch {
      toast.error("Unable to export recipe PDF.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-base-100 text-base-content shadow-2xl border border-base-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-base-100 border-b border-base-300 p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {recipe.category && (
                <span className="badge badge-outline badge-sm">
                  {recipe.category}
                </span>
              )}
              {recipe.difficulty && (
                <span
                  className={`badge badge-sm font-semibold ${
                    recipe.difficulty === "Master"
                      ? "badge-secondary"
                      : recipe.difficulty === "Medium"
                        ? "badge-warning"
                        : "badge-success"
                  }`}
                >
                  {recipe.difficulty}
                </span>
              )}
              {totalTime > 0 && (
                <span className="badge badge-ghost badge-sm gap-1">
                  <FaClock aria-hidden="true" />
                  {totalTime} min
                </span>
              )}
            </div>
            <h2
              id="recipe-modal-title"
              className="text-2xl sm:text-3xl font-extrabold"
            >
              {recipe.name}
            </h2>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-base-content/75">
              {(chefName || recipe.chefName) && (
                <span>
                  By{" "}
                  {chefId || recipe.chefId ? (
                    <Link
                      to={`/chef/${chefId || recipe.chefId}`}
                      onClick={onClose}
                      className="font-semibold underline hover:text-accent"
                    >
                      {chefName || recipe.chefName}
                    </Link>
                  ) : (
                    <span className="font-semibold">
                      {chefName || recipe.chefName}
                    </span>
                  )}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <StarRating rating={recipe.rating} />
                <span className="font-bold">{recipe.rating}</span>
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cooking mode"
            className="btn btn-circle btn-ghost btn-sm shrink-0"
          >
            <FaTimes className="text-lg" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-base-200 p-4 rounded-xl">
            <div className="inline-flex items-center gap-2 font-semibold">
              <FaUsers className="text-accent" aria-hidden="true" />
              <span>Servings: {baseServings * multiplier}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider text-base-content/70 font-semibold">
                Scale
              </span>
              {MULTIPLIERS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMultiplier(m)}
                  className={`btn btn-xs ${
                    multiplier === m ? "btn-accent" : "btn-ghost border border-base-300"
                  }`}
                >
                  {m}x
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold">Ingredients Checklist</h3>
              <span className="text-sm text-base-content/70">
                {preppedCount} / {ingredients.length} prepped
              </span>
            </div>
            <ul className="space-y-2">
              {ingredients.map((item, idx) => {
                const done = Boolean(checkedIngredients[idx]);
                return (
                  <li key={idx}>
                    <label
                      className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                        done
                          ? "bg-success/10 border-success/40 line-through text-base-content/60"
                          : "bg-base-100 border-base-300 hover:bg-base-200"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() =>
                          setCheckedIngredients((prev) => ({
                            ...prev,
                            [idx]: !prev[idx],
                          }))
                        }
                        className="checkbox checkbox-sm checkbox-success"
                      />
                      <span>{scaleIngredient(item, multiplier)}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold">Step-by-Step Cooking Mode</h3>
              <span className="text-sm font-semibold text-accent">
                {stepProgress}% done
              </span>
            </div>
            <progress
              className="progress progress-accent w-full mb-4"
              value={stepProgress}
              max="100"
            />
            <ol className="space-y-3">
              {steps.map((step, idx) => {
                const done = Boolean(checkedSteps[idx]);
                return (
                  <li key={idx}>
                    <label
                      className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                        done
                          ? "bg-success/10 border-success/40 text-base-content/60"
                          : "bg-base-100 border-base-300 hover:bg-base-200"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() =>
                          setCheckedSteps((prev) => ({
                            ...prev,
                            [idx]: !prev[idx],
                          }))
                        }
                        className="checkbox checkbox-sm checkbox-accent mt-0.5"
                      />
                      <span className={done ? "line-through" : ""}>
                        <strong className="mr-1.5">Step {idx + 1}:</strong>
                        {step}
                      </span>
                      {done && (
                        <FaCheck
                          className="text-success ml-auto mt-1 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </label>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-base-300">
            <button
              type="button"
              onClick={handleToggleFav}
              className={`btn ${saved ? "btn-accent" : "btn-outline"}`}
            >
              {saved ? (
                <FaBookmark aria-hidden="true" />
              ) : (
                <FaRegBookmark aria-hidden="true" />
              )}
              {saved ? "Saved in Cookbook" : "Save Recipe"}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="btn btn-outline"
            >
              <FaShareAlt aria-hidden="true" />
              Share Link
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="btn btn-primary ml-auto"
            >
              <FaDownload aria-hidden="true" />
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetailModal;
