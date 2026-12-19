
function SkillTags({
  skills = [],
  variant = "required",
}) {

  if (!Array.isArray(skills) || skills.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        Skills not specified.
      </p>
    );
  }

  const isRequired = variant === "required";

  return (
    <ul className="flex flex-wrap gap-2.5">

      {skills.map((skill, index) => (

        <li
          key={`${skill}-${index}`}
          className={`inline-flex items-center max-w-full px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
            isRequired
              ? "bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100"
              : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
          }`}
        >

          <span className="min-w-0 wrap-break-word">
            {skill}
          </span>

        </li>

      ))}

    </ul>
  );
}

export default SkillTags;
