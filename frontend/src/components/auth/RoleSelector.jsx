
import {
  UserRound,
  Building2,
} from "lucide-react";

import RoleCard from "./RoleCard";

import {
  REGISTRATION_ROLES,
} from "../../utils/registrationRole";

const roles = [
  {
    value: REGISTRATION_ROLES.JOB_SEEKER,
    title: "Job Seeker",
    description: "Find your dream job",
    icon: UserRound,
  },
  {
    value: REGISTRATION_ROLES.EMPLOYER,
    title: "Employer",
    description: "Find and hire talent",
    icon: Building2,
  },
];

function RoleSelector({
  value,
  onChange,
  disabled = false,
}) {
  return (
    <fieldset disabled={disabled}>
      <legend className="mb-3 text-sm font-semibold text-slate-700">
        Choose your account type

        <span
          className="ml-1 text-red-500"
          aria-hidden="true"
        >
          *
        </span>
      </legend>

      <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3">
        {roles.map((role) => (
          <RoleCard
            key={role.value}
            value={role.value}
            title={role.title}
            description={role.description}
            icon={role.icon}
            selected={value === role.value}
            onChange={onChange}
            disabled={disabled}
          />
        ))}
      </div>
    </fieldset>
  );
}

export default RoleSelector;
