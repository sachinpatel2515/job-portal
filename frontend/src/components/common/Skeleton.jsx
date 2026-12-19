
function Skeleton({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-slate-200 rounded-md motion-safe:animate-pulse ${className}`}
    />
  );
}

export default Skeleton;
