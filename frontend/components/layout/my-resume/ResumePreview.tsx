import { useFormContext } from "@/frontend/context/FormProvider";
import React from "react";
import PersonalDetailsPreview from "./previews/PersonalDetailsPreview";
import SkillsPreview from "./previews/SkillsPreview";
import SummaryPreview from "./previews/SummaryPreview";
import ExperiencePreview from "./previews/ExperiencePreview";
import EducationalPreview from "./previews/EducationalPreview";
import ProjectsPreview from "./previews/ProjectsPreview";
import LanguagesPreview from "./previews/LanguagesPreview";
import HobbiesPreview from "./previews/HobbiesPreview";
import { themeColors } from "@/frontend/utils";

const ResumePreview = () => {
  const { formData } = useFormContext();

  if (Object.keys(formData || {}).length === 0) {
    return (
      <div className="flex items-center justify-center">
        <div className="w-[210mm] min-h-[297mm] rounded-sm shadow-lg skeleton" />
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto no-scrollbar py-4 flex justify-start md:justify-center">
      <div
        className="shadow-lg p-14 border-t-[20px] bg-white w-[210mm] min-h-[297mm] print:shadow-none shrink-0"
        style={{
          borderColor: formData?.themeColor || themeColors[0],
        }}
      >
        <PersonalDetailsPreview />
        <SummaryPreview />
        {formData?.experience?.length > 0 && <ExperiencePreview />}
        {formData?.education?.length > 0 && <EducationalPreview />}
        {formData?.skills?.length > 0 && <SkillsPreview />}
        {formData?.projects?.length > 0 && <ProjectsPreview />}
        {formData?.languages?.length > 0 && <LanguagesPreview />}
        {formData?.hobbies && <HobbiesPreview />}
      </div>
    </div>
  );
};

export default ResumePreview;
