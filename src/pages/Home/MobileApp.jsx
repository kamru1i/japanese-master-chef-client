import image from "../../assets/mobile-app.png";

const MobileApp = () => {
  return (
    <section className="mt-24 lg:mt-32 text-center">
      <h2 className="font-extrabold text-3xl lg:text-5xl">
        Introducing Our Mobile App
      </h2>
      <hr className="border-t-2 border-base-300 w-40 mx-auto mt-4" />
      <p className="text-lg mt-6 max-w-2xl mx-auto text-base-content/75 mb-12">
        Introducing our Japanese Master Chef Mobile App — your passport to the
        extraordinary world of Japanese cuisine right at your fingertips.
      </p>
      <img
        loading="lazy"
        src={image}
        alt="Japanese Master Chef mobile app preview"
        className="mx-auto max-w-full rounded-2xl"
      />
    </section>
  );
};

export default MobileApp;
