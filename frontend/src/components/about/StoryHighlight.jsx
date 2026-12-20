
function StoryHighlight({
  icon: Icon,
  title,
  description,
}) {
  return (
    <div className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 text-center transition-colors hover:border-blue-300 hover:bg-blue-50/50 sm:p-6">

      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">

        <Icon
          size={26}
          strokeWidth={1.8}
          aria-hidden="true"
        />

      </div>

      <h3 className="text-lg font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        {description}
      </p>

    </div>
  );
}

export default StoryHighlight;
