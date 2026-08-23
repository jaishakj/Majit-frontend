import "./Skeleton.css";

export function SkeletonBlock({ width = "100%", height = 16, radius = 8, style }) {
  return <span className="skeleton" style={{ width, height, borderRadius: radius, display: "block", ...style }} />;
}

export function SkeletonCardGrid({ count = 6 }) {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <SkeletonBlock height={140} radius={16} />
          <SkeletonBlock width="70%" height={18} />
          <SkeletonBlock width="45%" height={14} />
          <div className="skeleton-chip-row">
            <SkeletonBlock width={54} height={22} radius={999} />
            <SkeletonBlock width={70} height={22} radius={999} />
            <SkeletonBlock width={48} height={22} radius={999} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkeletonRows({ count = 5 }) {
  return (
    <div className="skeleton-rows">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonBlock key={i} height={52} radius={14} />
      ))}
    </div>
  );
}
