
import { CircleCheck } from "lucide-react";

function DetailList({
  items = [],
  variant = "default",
}) {

  if (!Array.isArray(items) || items.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        Information not specified.
      </p>
    );
  }

  const isBenefit = variant === "benefits";

  return (
    <ul
      className={
        isBenefit
          ? "grid grid-cols-1 sm:grid-cols-2 gap-3"
          : "space-y-4"
      }
    >

      {items.map((item, index) => (

        <li
          key={`${item}-${index}`}
          className={`flex items-start gap-3 ${
            isBenefit
              ? "bg-green-50 border border-green-100 rounded-xl p-4"
              : ""
          }`}
        >

          <CircleCheck
            size={19}
            aria-hidden="true"
            className={`shrink-0 mt-0.5 ${
              isBenefit
                ? "text-green-600"
                : "text-blue-600"
            }`}
          />

          <span
            className={`text-sm sm:text-base leading-relaxed wrap-break-word min-w-0 ${
              isBenefit
                ? "text-green-800"
                : "text-slate-600"
            }`}
          >
            {item}
          </span>

        </li>

      ))}

    </ul>
  );
}

export default DetailList;
