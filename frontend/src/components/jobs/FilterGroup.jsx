
import { useState } from "react";
import { ChevronDown } from "lucide-react";

function FilterGroup({
  title,
  options,
  selectedValues = [],
  onChange,
  defaultOpen = true,
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-slate-200 py-5">

      {/* Filter Heading */}
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        className="flex items-center justify-between gap-3 w-full text-left cursor-pointer"
      >

        <div className="flex items-center gap-2">

          <h3 className="font-semibold text-slate-900">
            {title}
          </h3>

          {selectedValues.length > 0 && (
            <span className="flex items-center justify-center min-w-5 h-5 px-1.5 bg-blue-100 text-blue-600 rounded-full text-xs font-semibold">

              {selectedValues.length}

            </span>
          )}

        </div>

        <ChevronDown
          size={18}
          className={`text-slate-500 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />

      </button>

      {/* Filter Options */}
      {isOpen && (
        <div className="mt-4 space-y-3">

          {options.map((option) => (
            <label
              key={option.value}
              className="group flex items-center gap-3 cursor-pointer"
            >

              <input
                type="checkbox"
                checked={selectedValues.includes(option.value)}
                onChange={() => onChange(option.value)}
                className="w-4 h-4 shrink-0 accent-blue-600 cursor-pointer"
              />

              <span className="text-sm text-slate-600 group-hover:text-blue-600 transition-colors">

                {option.label}

              </span>

            </label>
          ))}

        </div>
      )}

    </div>
  );
}

export default FilterGroup;
