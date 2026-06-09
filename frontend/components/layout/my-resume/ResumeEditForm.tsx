"use client";

import React, { useState } from "react";
import { Button } from "../../ui/button";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Cpu } from "lucide-react";
import { redirect } from "next/navigation";
import { useRouter } from "next-nprogress-bar";
import PersonalDetailsForm from "./forms/PersonalDetailsForm";
import SummaryForm from "./forms/SummaryForm";
import ExperienceForm from "./forms/ExperienceForm";
import EducationForm from "./forms/EducationForm";
import SkillsForm from "./forms/SkillsForm";
import ProjectsForm from "./forms/ProjectsForm";
import LanguagesForm from "./forms/LanguagesForm";
import HobbiesForm from "./forms/HobbiesForm";
import ThemeColor from "@/frontend/components/layout/ThemeColor";
import { useToast } from "@/frontend/components/ui/use-toast";
import { useFormContext } from "@/frontend/context/FormProvider";
import {
  addEducationToResume,
  addExperienceToResume,
  addSkillToResume,
  addProjectToResume,
  addLanguageToResume,
  updateResume,
} from "@/backend/actions/resume.actions";
import { evaluateResume } from "@/lib/ats-evaluator";

const ResumeEditForm = ({
  params,
  userId,
}: {
  params: { id: string };
  userId: string | undefined;
}) => {
  if (!userId) {
    return null;
  }

  const router = useRouter();
  const { toast } = useToast();
  const [activeFormIndex, setActiveFormIndex] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const { formData } = useFormContext();

  const evaluation = React.useMemo(() => {
    return evaluateResume(formData || {});
  }, [formData]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white border border-slate-200/80 p-3.5 rounded-2xl shadow-sm gap-3">
        <div className="flex items-center justify-between w-full sm:w-auto gap-3">
          <ThemeColor params={params} />
          <div className="flex items-center space-x-1.5 bg-slate-950 text-white px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm select-none">
            <Cpu className="w-3.5 h-3.5 text-primary-400 animate-pulse" />
            <span>ATS Score: {evaluation.score}%</span>
          </div>
        </div>
        <div className="flex items-center justify-end w-full sm:w-auto gap-3">
          {activeFormIndex > 1 && (
            <Button
              className="flex gap-2 bg-primary-700 hover:bg-primary-800 text-white"
              size="sm"
              onClick={() => setActiveFormIndex(activeFormIndex - 1)}
            >
              <ArrowLeft /> Prev
            </Button>
          )}
          <Button
            className="flex gap-2 bg-primary-700 hover:bg-primary-800 text-white"
            size="sm"
            disabled={isLoading}
            onClick={async () => {
              if (activeFormIndex != 8) {
                setActiveFormIndex(activeFormIndex + 1);
              } else {
                setIsLoading(true);

                const updates = {
                  firstName: formData?.firstName,
                  lastName: formData?.lastName,
                  jobTitle: formData?.jobTitle,
                  address: formData?.address,
                  phone: formData?.phone,
                  email: formData?.email,
                  summary: formData?.summary,
                  hobbies: formData?.hobbies,
                  experience: formData?.experience,
                  education: formData?.education,
                  skills: formData?.skills,
                  projects: formData?.projects,
                  languages: formData?.languages,
                };

                const updateResult = await updateResume({
                  resumeId: params.id,
                  updates: {
                    firstName: updates.firstName,
                    lastName: updates.lastName,
                    jobTitle: updates.jobTitle,
                    address: updates.address,
                    phone: updates.phone,
                    email: updates.email,
                    summary: updates.summary,
                    hobbies: updates.hobbies,
                  },
                });

                const experienceResult = await addExperienceToResume(
                  params.id,
                  updates.experience
                );

                const educationResult = await addEducationToResume(
                  params.id,
                  updates.education
                );

                const skillsResult = await addSkillToResume(
                  params.id,
                  updates.skills
                );

                const projectsResult = await addProjectToResume(
                  params.id,
                  updates.projects
                );

                const languagesResult = await addLanguageToResume(
                  params.id,
                  updates.languages
                );

                setIsLoading(false);

                if (
                  updateResult.success &&
                  experienceResult.success &&
                  educationResult.success &&
                  skillsResult.success &&
                  projectsResult.success &&
                  languagesResult.success
                ) {
                  router.push("/my-resume/" + params.id + "/view");
                } else {
                  toast({
                    title: "Uh Oh! Something went wrong.",
                    description:
                      updateResult?.error ||
                      experienceResult?.error ||
                      educationResult?.error ||
                      skillsResult?.error ||
                      projectsResult?.error ||
                      languagesResult?.error,
                    variant: "destructive",
                    className: "bg-white",
                  });
                }
              }
            }}
          >
            {activeFormIndex == 8 ? (
              <>
                {isLoading ? (
                  <>
                    Finishing &nbsp; <Loader2 className="size-5 animate-spin" />
                  </>
                ) : (
                  <>
                    Finish <CheckCircle2 className="size-5" />
                  </>
                )}
              </>
            ) : (
              <>
                Next <ArrowRight />
              </>
            )}
          </Button>
        </div>
      </div>
      {activeFormIndex == 1 ? (
        <PersonalDetailsForm params={params} />
      ) : activeFormIndex == 2 ? (
        <SummaryForm params={params} />
      ) : activeFormIndex == 3 ? (
        <ExperienceForm params={params} />
      ) : activeFormIndex == 4 ? (
        <EducationForm params={params} />
      ) : activeFormIndex == 5 ? (
        <SkillsForm params={params} />
      ) : activeFormIndex == 6 ? (
        <ProjectsForm params={params} />
      ) : activeFormIndex == 7 ? (
        <LanguagesForm params={params} />
      ) : activeFormIndex == 8 ? (
        <HobbiesForm params={params} />
      ) : activeFormIndex == 9 ? (
        redirect("/my-resume/" + params.id + "/view")
      ) : null}
    </div>
  );
};

export default ResumeEditForm;
