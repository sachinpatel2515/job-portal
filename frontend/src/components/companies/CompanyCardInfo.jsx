
function CompanyCardInfo({
  icon: Icon,
  value,
}) {
  return (
    <div className="flex items-center gap-3 min-w-0">

      <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0">

        <Icon
          size={18}
          aria-hidden="true"
        />

      </div>

      <span className="text-sm text-slate-600 leading-relaxed wrap-break-word min-w-0">

        {value || "Not specified"}

      </span>

    </div>
  );
}

export default CompanyCardInfo;
