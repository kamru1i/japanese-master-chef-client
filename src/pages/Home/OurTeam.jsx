import { useEffect, useState } from "react";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { fetchJson } from "../../config/api";

const TeamAvatar = ({ name, image }) => {
  const [failed, setFailed] = useState(false);
  const initials = (name || "TM")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (!image || failed) {
    return (
      <div
        className="w-28 h-28 rounded-full bg-gray-900 text-white flex items-center justify-center text-2xl font-bold border-r-4 border-b-2 border-amber-500"
        aria-label={name}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      loading="lazy"
      decoding="async"
      className="w-28 h-28 rounded-full object-cover object-top border-r-4 border-b-2 border-gray-900"
      src={image}
      alt={name}
      onError={() => setFailed(true)}
    />
  );
};

const OurTeam = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetchJson("/teams", { signal: controller.signal })
      .then((data) => {
        setTeams(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError("Unable to load team members right now.");
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <section className="mt-24 lg:mt-32">
      <h2 className="text-center font-extrabold text-3xl lg:text-5xl">
        Our Team
      </h2>
      <hr className="border-t-2 border-base-300 w-24 mx-auto mt-4" />
      <p className="text-lg mt-6 max-w-2xl mx-auto text-center text-base-content/75 mb-14">
        Behind the scenes of our Japanese Master Chef website, we have a
        dedicated team of professionals who work tirelessly to ensure a seamless
        and captivating culinary exploration for our valued visitors.
      </p>

      {loading ? (
        <LoadingSpinner label="Loading team..." />
      ) : error ? (
        <p className="text-center text-error font-medium">{error}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-center border border-base-300 p-8 sm:p-10 rounded-2xl shadow-lg bg-base-100">
          {teams.map((member) => (
            <div key={member.id} className="flex flex-col items-center">
              <div className="mb-4">
                <TeamAvatar name={member.name} image={member.image} />
              </div>
              <h3 className="text-lg font-bold mb-1">{member.name}</h3>
              <p className="text-sm font-medium text-base-content/70">
                {member.designation}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default OurTeam;
