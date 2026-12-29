import { Link } from "react-router-dom";
import { FaBookmark, FaDownload, FaTrash, FaUtensils } from "react-icons/fa";
import toast from "react-hot-toast";
import NavBar from "../shared/Navbar/NavBar";
import RecipeCard from "../../components/RecipeCard/RecipeCard";
import { useFavorites } from "../../providers/FavoritesContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const Favorites = () => {
  useDocumentTitle("Saved Cookbook");
  const { favorites, clearFavorites } = useFavorites();

  const handleExportCookbook = async () => {
    if (favorites.length === 0) return;
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 48;
      const maxWidth = pageWidth - margin * 2;
      let y = 64;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.text("Japanese Master Chef — My Saved Cookbook", margin, y);
      y += 24;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.text(
        `${favorites.length} curated recipe${favorites.length === 1 ? "" : "s"} • Generated ${new Date().toLocaleDateString()}`,
        margin,
        y
      );
      y += 20;
      doc.setDrawColor(180);
      doc.line(margin, y, pageWidth - margin, y);
      y += 28;

      favorites.forEach((recipe, idx) => {
        if (y > pageHeight - 160) {
          doc.addPage();
          y = margin;
        }

        doc.setFont("helvetica", "bold");
        doc.setFontSize(15);
        doc.text(`${idx + 1}. ${recipe.name}`, margin, y);
        y += 18;

        doc.setFont("helvetica", "italic");
        doc.setFontSize(10);
        const sub = [
          recipe.chefName ? `Chef ${recipe.chefName}` : "",
          recipe.category || "",
          recipe.difficulty || "",
          recipe.rating ? `Rating ${recipe.rating}/5` : "",
        ]
          .filter(Boolean)
          .join(" • ");
        if (sub) {
          doc.text(sub, margin, y);
          y += 16;
        }

        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text("Ingredients:", margin, y);
        y += 15;

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        (recipe.ingredients || []).forEach((item) => {
          const lines = doc.splitTextToSize(`• ${item}`, maxWidth);
          if (y + lines.length * 14 > pageHeight - margin) {
            doc.addPage();
            y = margin;
          }
          doc.text(lines, margin + 8, y);
          y += lines.length * 14;
        });

        y += 6;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.text("Method:", margin, y);
        y += 15;

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        const methodLines = doc.splitTextToSize(
          recipe.cooking_method || "",
          maxWidth
        );
        if (y + methodLines.length * 14 > pageHeight - margin) {
          doc.addPage();
          y = margin;
        }
        doc.text(methodLines, margin + 8, y);
        y += methodLines.length * 14 + 24;
      });

      doc.save("japanese-master-chef-cookbook.pdf");
      toast.success("Cookbook PDF exported!");
    } catch {
      toast.error("Unable to export cookbook PDF.");
    }
  };

  const handleClear = () => {
    clearFavorites();
    toast.success("Cleared saved cookbook");
  };

  return (
    <div className="px-6 lg:px-24 xl:px-40 pt-10 pb-24">
      <NavBar variant="light" />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-accent mb-2">
            <FaBookmark aria-hidden="true" />
            Personal Collection
          </p>
          <h1 className="font-extrabold text-3xl sm:text-5xl">
            Saved Cookbook
          </h1>
          <p className="text-base-content/75 mt-2">
            Your saved recipes persist across sessions and can be exported into
            one printable PDF cookbook.
          </p>
        </div>

        {favorites.length > 0 && (
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExportCookbook}
              className="btn btn-primary gap-2 cursor-pointer"
            >
              <FaDownload aria-hidden="true" />
              Export Cookbook PDF
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="btn btn-outline btn-error gap-2 cursor-pointer"
            >
              <FaTrash aria-hidden="true" />
              Clear All
            </button>
          </div>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20 px-6 bg-base-200 border border-base-300 rounded-3xl space-y-5">
          <FaBookmark
            className="text-5xl mx-auto text-base-content/30"
            aria-hidden="true"
          />
          <h2 className="text-2xl font-bold">Your cookbook is empty</h2>
          <p className="text-base-content/70 max-w-md mx-auto">
            Bookmark any signature dish from a chef&apos;s page or the Recipes
            Explorer to build your personal Japanese cookbook.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/recipes" className="btn btn-primary gap-2">
              <FaUtensils aria-hidden="true" />
              Explore Recipes
            </Link>
            <Link to="/" className="btn btn-outline">
              Meet Master Chefs
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {favorites.map((recipe) => (
            <RecipeCard
              key={recipe.recipeId}
              recipe={recipe}
              chefId={recipe.chefId}
              chefName={recipe.chefName}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
