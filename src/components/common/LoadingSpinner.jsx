const LoadingSpinner = ({ label = "Loading..." }) => {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-12"
      role="status"
      aria-live="polite"
    >
      <span className="loading loading-spinner loading-lg text-primary" />
      <span className="text-sm font-medium text-base-content/70">{label}</span>
    </div>
  );
};

export default LoadingSpinner;
