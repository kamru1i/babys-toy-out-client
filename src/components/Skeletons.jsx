export const CardSkeletonGrid = ({ count = 8 }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
    {Array.from({ length: count }).map((_, idx) => (
      <div
        key={idx}
        className="card bg-base-100 border border-base-300 shadow-sm p-4 space-y-4"
      >
        <div className="skeleton h-52 w-full rounded-lg" />
        <div className="skeleton h-6 w-3/4 mx-auto" />
        <div className="skeleton h-4 w-1/2 mx-auto" />
        <div className="skeleton h-10 w-full rounded" />
      </div>
    ))}
  </div>
);

export const TableSkeletonRows = ({ rows = 6, cols = 6 }) => (
  <div className="space-y-3 py-4">
    {Array.from({ length: rows }).map((_, rIdx) => (
      <div key={rIdx} className="grid gap-4" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: cols }).map((__, cIdx) => (
          <div key={cIdx} className="skeleton h-10 w-full rounded" />
        ))}
      </div>
    ))}
  </div>
);

export const DetailsSkeleton = () => (
  <div className="my-16 px-7 lg:px-16 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
    <div className="skeleton h-96 w-full rounded-xl" />
    <div className="space-y-5">
      <div className="skeleton h-10 w-3/4" />
      <div className="skeleton h-6 w-1/3" />
      <div className="skeleton h-24 w-full" />
      <div className="skeleton h-12 w-48" />
    </div>
  </div>
);

export const PageSkeleton = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center px-7 lg:px-16 py-16 gap-6">
    <div className="skeleton h-10 w-64 rounded" />
    <div className="w-full max-w-5xl">
      <CardSkeletonGrid count={4} />
    </div>
  </div>
);
