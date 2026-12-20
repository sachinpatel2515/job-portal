
function CompanyOverviewItem({
  icon: Icon,
  label,
  value,
}) {
  const displayValue =
    value == null ||
    (typeof value === "string" && !value.trim())
      ? "Not specified"
      : value;

  return (
    <div className="relative min-w-0 pl-14 sm:pl-15 min-h-11">

      <dt className="text-xs sm:text-sm text-slate-500">

        <span
          aria-hidden="true"
          className="absolute top-0 left-0 w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center"
        >

          <Icon size={21} />

        </span>

        {label}

      </dt>

      <dd className="text-sm sm:text-base font-semibold text-slate-800 mt-1 wrap-break-word">

        {displayValue}

      </dd>

    </div>
  );
}

export default CompanyOverviewItem;
