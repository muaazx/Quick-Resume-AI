import { useFormContext } from "@/frontend/context/FormProvider";
import { themeColors } from "@/frontend/utils";
import React from "react";

const ProjectsPreview = () => {
  const { formData } = useFormContext();

  return (
    <div className="my-6">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{
          color: formData?.themeColor || themeColors[0],
        }}
      >
        Project{formData?.projects?.length > 1 ? "s" : ""}
      </h2>
      <hr
        style={{
          borderColor: formData?.themeColor || themeColors[0],
        }}
      />

      {formData?.projects?.map((project: any, index: number) => (
        <div key={index} className="my-5">
          <h2
            className="text-sm font-bold flex justify-between"
            style={{
              color: formData?.themeColor || themeColors[0],
            }}
          >
            <span>{project?.title}</span>
            <span className="text-xs text-gray-600 font-normal">
              {project?.startDate}
              {project?.startDate && project?.endDate && " to "}
              {project?.endDate}
            </span>
          </h2>
          {project?.technologies && (
            <h2 className="text-xs font-semibold my-1">
              <span className="text-gray-700">Technologies: </span>
              <span className="font-normal text-gray-600">{project?.technologies}</span>
            </h2>
          )}
          {project?.link && (
            <h2 className="text-xs my-1">
              <a href={project?.link} target="_blank" className="text-blue-500 hover:underline">{project?.link}</a>
            </h2>
          )}
          {project?.description && (
            <div className="text-xs my-2 text-justify">
              {project?.description}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ProjectsPreview;
