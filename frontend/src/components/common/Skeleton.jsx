
function Skeleton({
  className = "",
  style,
}) {
  return (
    <div
      aria-hidden="true"
      style={style}
      className={`bg-slate-200 rounded-md motion-safe:animate-pulse ${className}`}
    />
  );
}

export default Skeleton;
