
import {
  FileText,
  ClipboardList,
  GraduationCap,
  CodeXml,
  Sparkles,
  Gift,
} from "lucide-react";

import DetailSection from "./DetailSection";
import DetailList from "./DetailList";
import SkillTags from "./SkillTags";

function JobDescription({ job }) {

  return (
    <div className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl shadow-sm px-5 sm:px-8 lg:px-10 divide-y divide-slate-200 min-w-0">

      {/* 1. Job Description */}
      <DetailSection
        title="Job Description"
        icon={FileText}
      >

        <p className="text-slate-600 text-sm sm:text-base leading-8 whitespace-pre-line wrap-break-word">
          {job.description ||
            "Job description is not available."}
        </p>

      </DetailSection>

      {/* 2. Key Responsibilities */}
      <DetailSection
        title="Key Responsibilities"
        icon={ClipboardList}
      >

        <DetailList
          items={job.responsibilities}
        />

      </DetailSection>

      {/* 3. Required Qualifications */}
      <DetailSection
        title="Required Qualifications"
        icon={GraduationCap}
      >

        <DetailList
          items={job.qualifications}
        />

        {/* Educational Requirements */}
        {job.education && (

          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 sm:p-5 mt-6">

            <h3 className="text-sm font-semibold text-blue-800 mb-2">
              Educational Requirements
            </h3>

            <p className="text-sm sm:text-base text-blue-700 leading-relaxed wrap-break-word">
              {job.education}
            </p>

          </div>

        )}

      </DetailSection>

      {/* 4. Required Skills */}
      <DetailSection
        title="Required Skills"
        icon={CodeXml}
      >

        <p className="text-sm text-slate-500 mb-4">
          Essential technical skills for this role.
        </p>

        <SkillTags
          skills={job.skills}
          variant="required"
        />

      </DetailSection>

      {/* 5. Preferred Skills */}
      <DetailSection
        title="Preferred Skills"
        icon={Sparkles}
      >

        <p className="text-sm text-slate-500 mb-4">
          Additional skills that may strengthen your
          application.
        </p>

        <SkillTags
          skills={job.preferredSkills}
          variant="preferred"
        />

      </DetailSection>

      {/* 6. Benefits and Perks */}
      <DetailSection
        title="Benefits & Perks"
        icon={Gift}
      >

        <DetailList
          items={job.benefits}
          variant="benefits"
        />

      </DetailSection>

    </div>
  );
}

export default JobDescription;
