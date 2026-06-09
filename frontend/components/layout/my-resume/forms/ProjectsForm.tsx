"use client";

import { useState } from "react";
import { useFormContext } from "@/frontend/context/FormProvider";
import { Button } from "@/frontend/components/ui/button";
import { Input } from "@/frontend/components/ui/input";
import { Loader2, Minus, Plus } from "lucide-react";
import { addProjectToResume } from "@/backend/actions/resume.actions";
import { useToast } from "@/frontend/components/ui/use-toast";
import { Textarea } from "@/frontend/components/ui/textarea";

const ProjectsForm = ({ params }: { params: { id: string } }) => {
  const { formData, handleInputChange } = useFormContext();
  const [projectsList, setProjectsList] = useState(
    formData.projects && formData.projects.length > 0
      ? formData.projects
      : [
          {
            title: "",
            technologies: "",
            startDate: "",
            endDate: "",
            link: "",
            description: "",
          },
        ]
  );
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleChange = (index: number, event: any) => {
    const newProjectsList = [...projectsList];
    const { name, value } = event.target;
    newProjectsList[index][name] = value;
    setProjectsList(newProjectsList);

    handleInputChange({
      target: {
        name: "projects",
        value: newProjectsList,
      },
    });
  };

  const AddNewProjects = () => {
    const newProjectsList = [
      ...projectsList,
      {
        title: "",
        technologies: "",
        startDate: "",
        endDate: "",
        link: "",
        description: "",
      },
    ];
    setProjectsList(newProjectsList);

    handleInputChange({
      target: {
        name: "projects",
        value: newProjectsList,
      },
    });
  };

  const RemoveProjects = () => {
    const newProjectsList = projectsList.slice(0, -1);
    setProjectsList(newProjectsList);

    handleInputChange({
      target: {
        name: "projects",
        value: newProjectsList,
      },
    });
  };

  const onSave = async (e: any) => {
    e.preventDefault();

    setIsLoading(true);

    const result = await addProjectToResume(params.id, formData.projects);

    if (result.success) {
      toast({
        title: "Information saved.",
        description: "Projects updated successfully.",
        className: "bg-white",
      });
    } else {
      toast({
        title: "Uh Oh! Something went wrong.",
        description: result?.error,
        variant: "destructive",
        className: "bg-white",
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
      <h2 className="text-lg font-semibold leading-none tracking-tight">
        Projects
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Add your notable projects
      </p>

      <div className="mt-5">
        {projectsList.map((item: any, index: number) => (
          <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5 border p-4 rounded-lg">
            <div>
              <label className="text-slate-700 font-semibold text-sm">Project Title:</label>
              <Input
                name="title"
                onChange={(event) => handleChange(index, event)}
                defaultValue={item?.title}
              />
            </div>
            <div>
              <label className="text-slate-700 font-semibold text-sm">Technologies:</label>
              <Input
                name="technologies"
                onChange={(event) => handleChange(index, event)}
                defaultValue={item?.technologies}
                placeholder="e.g. React, Node.js"
              />
            </div>
            <div>
              <label className="text-slate-700 font-semibold text-sm">Start Date:</label>
              <Input
                type="date"
                name="startDate"
                onChange={(event) => handleChange(index, event)}
                defaultValue={item?.startDate}
              />
            </div>
            <div>
              <label className="text-slate-700 font-semibold text-sm">End Date:</label>
              <Input
                type="date"
                name="endDate"
                onChange={(event) => handleChange(index, event)}
                defaultValue={item?.endDate}
              />
            </div>
            <div className="col-span-2">
              <label className="text-slate-700 font-semibold text-sm">Project Link:</label>
              <Input
                name="link"
                onChange={(event) => handleChange(index, event)}
                defaultValue={item?.link}
                placeholder="https://"
              />
            </div>
            <div className="col-span-2">
              <label className="text-slate-700 font-semibold text-sm">Description:</label>
              <Textarea
                name="description"
                className="min-h-[10em]"
                onChange={(event) => handleChange(index, event)}
                defaultValue={item?.description}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex gap-2 justify-between">
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={AddNewProjects}
            className="text-primary"
          >
            <Plus className="size-4 mr-2" /> Add More
          </Button>
          <Button
            variant="outline"
            onClick={RemoveProjects}
            className="text-primary"
          >
            <Minus className="size-4 mr-2" /> Remove
          </Button>
        </div>
        <Button
          disabled={isLoading}
          onClick={onSave}
          className="bg-primary-700 hover:bg-primary-800 text-white"
        >
          {isLoading ? (
            <>
              <Loader2 size={20} className="animate-spin" /> &nbsp; Saving
            </>
          ) : (
            "Save"
          )}
        </Button>
      </div>
    </div>
  );
};

export default ProjectsForm;
