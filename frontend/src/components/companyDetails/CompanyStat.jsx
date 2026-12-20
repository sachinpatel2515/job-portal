
function CompanyStat({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl p-4 sm:p-5 min-w-0">

      <div className="w-11 h-11 sm:w-12 sm:h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0">

        <Icon
          size={22}
          aria-hidden="true"
        />

      </div>

      <div className="min-w-0 text-center sm:text-left">

        <dd className="text-lg sm:text-xl font-bold text-slate-900 wrap-break-word">
          {value ?? "Not specified"}
        </dd>

        <dt className="text-xs sm:text-sm text-slate-500 mt-1">
          {label}
        </dt>

      </div>

    </div>
  );
}

export default CompanyStat;
