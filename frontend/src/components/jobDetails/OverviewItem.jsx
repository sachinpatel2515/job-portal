
function OverviewItem({
  icon: Icon,
  label,
  value,
}) {

  const displayValue =
    value === null ||
    value === undefined ||
    value === ""
      ? "Not specified"
      : value;

  return (
    <div className="flex items-start gap-3 sm:gap-4 min-w-0">

      {/* Overview Icon */}
      <div className="w-11 h-11 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">

        {Icon && (
          <Icon
            size={21}
            aria-hidden="true"
          />
        )}

      </div>

      {/* Overview Information */}
      <div className="flex-1 min-w-0">

        <dt className="text-xs sm:text-sm text-slate-500 mb-1">
          {label}
        </dt>

        <dd className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed wrap-break-word">
          {displayValue}
        </dd>

      </div>

    </div>
  );
}

export default OverviewItem;
