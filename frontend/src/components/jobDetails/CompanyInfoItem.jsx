
function CompanyInfoItem({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 sm:p-5 min-w-0">

      {/* Icon */}
      {Icon && (
        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-3">

          <Icon
            size={21}
            aria-hidden="true"
          />

        </div>
      )}

      {/* Label */}
      <dt className="text-xs sm:text-sm text-slate-500 mb-1.5">
        {label}
      </dt>

      {/* Value */}
      <dd className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed wrap-break-word">
        {value ?? "Not specified"}
      </dd>

    </div>
  );
}

export default CompanyInfoItem;
