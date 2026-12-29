export const ChefGridSkeleton = ({ count = 6 }) => (
  <div
    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
    aria-label="Loading chefs"
    aria-busy="true"
  >
    {Array.from({ length: count }, (_, idx) => (
      <div
        key={idx}
        className="card bg-base-100 border border-base-300 overflow-hidden shadow"
      >
        <div className="h-72 w-full skeleton-shimmer" />
        <div className="card-body space-y-3">
          <div className="h-6 w-2/3 rounded skeleton-shimmer" />
          <div className="h-4 w-1/2 rounded skeleton-shimmer" />
          <div className="h-4 w-5/6 rounded skeleton-shimmer" />
          <div className="flex justify-between items-center pt-4">
            <div className="h-5 w-20 rounded skeleton-shimmer" />
            <div className="h-10 w-28 rounded-lg skeleton-shimmer" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const RecipeGridSkeleton = ({ count = 6 }) => (
  <div
    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
    aria-label="Loading recipes"
    aria-busy="true"
  >
    {Array.from({ length: count }, (_, idx) => (
      <div
        key={idx}
        className="card bg-base-200 border border-base-300 p-6 space-y-4 shadow"
      >
        <div className="flex justify-between">
          <div className="h-5 w-24 rounded-full skeleton-shimmer" />
          <div className="h-5 w-16 rounded-full skeleton-shimmer" />
        </div>
        <div className="h-7 w-3/4 rounded skeleton-shimmer" />
        <div className="space-y-2">
          <div className="h-4 w-full rounded skeleton-shimmer" />
          <div className="h-4 w-5/6 rounded skeleton-shimmer" />
          <div className="h-4 w-2/3 rounded skeleton-shimmer" />
        </div>
        <div className="flex justify-between items-center pt-4 border-t border-base-300">
          <div className="h-5 w-24 rounded skeleton-shimmer" />
          <div className="h-9 w-24 rounded-lg skeleton-shimmer" />
        </div>
      </div>
    ))}
  </div>
);

export const PageLoader = () => (
  <div
    className="min-h-[60vh] flex flex-col items-center justify-center gap-3 px-6"
    role="status"
    aria-live="polite"
  >
    <span className="loading loading-spinner loading-lg text-accent" />
    <p className="text-sm font-medium text-base-content/70">
      Loading Japanese Master Chef...
    </p>
  </div>
);
