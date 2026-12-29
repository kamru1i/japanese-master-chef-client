import { useEffect, useState } from "react";
import ChefCard from "../../components/ChefCard/ChefCard";
import BannerForHome from "../../layouts/BannerForHome/BannerForHome";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { fetchJson } from "../../config/api";
import AboutUs from "../AboutUs/AboutUs";
import News from "../News/News";
import Recipes from "./Recipes";
import Reviews from "./Reviews";
import MobileApp from "./MobileApp";
import QnA from "./QnA";
import OurTeam from "./OurTeam";
import FoodGallery from "./FoodGallery";
import ContactUs from "./ContactUs";

const Home = () => {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({
    attempt: -1,
    chefs: [],
    error: "",
  });

  useEffect(() => {
    const controller = new AbortController();

    fetchJson("/allChefData", { signal: controller.signal })
      .then((data) => {
        setState({
          attempt,
          chefs: Array.isArray(data?.chefs) ? data.chefs : [],
          error: "",
        });
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setState({
          attempt,
          chefs: [],
          error: err.message || "Unable to load chefs right now.",
        });
      });

    return () => controller.abort();
  }, [attempt]);

  const loading = state.attempt !== attempt;
  const chefs = loading ? [] : state.chefs;
  const error = loading ? "" : state.error;

  return (
    <div>
      <BannerForHome />
      <Recipes />
      <FoodGallery />

      <div className="px-6 lg:px-24 xl:px-40 my-24 lg:my-32">
        <section id="chefs-section" className="scroll-mt-10">
          <h2 className="font-extrabold text-3xl lg:text-5xl text-center">
            Chefs Category
          </h2>
          <hr className="border-t-2 border-base-300 w-28 mx-auto mt-4" />
          <p className="text-lg mt-6 max-w-2xl mx-auto text-center text-base-content/75 mb-14">
            Experience the passion and expertise of these talented chefs as they
            create culinary masterpieces that enchant your taste buds.
          </p>

          {loading ? (
            <LoadingSpinner label="Loading master chefs..." />
          ) : error ? (
            <div className="text-center py-12 space-y-4">
              <p className="text-error font-medium">{error}</p>
              <button
                type="button"
                onClick={() => setAttempt((prev) => prev + 1)}
                className="btn btn-primary"
              >
                Retry
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {chefs.map((chef) => (
                <ChefCard key={chef.chefId} chef={chef} />
              ))}
            </div>
          )}
        </section>

        <AboutUs />
        <News />
        <Reviews />
        <MobileApp />
        <QnA />
        <OurTeam />
        <ContactUs />
      </div>
    </div>
  );
};

export default Home;
