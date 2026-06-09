"use client";

import { useState } from "react";
import { useFormContext } from "@/frontend/context/FormProvider";
import { Button } from "@/frontend/components/ui/button";
import { Input } from "@/frontend/components/ui/input";
import { Loader2, Minus, Plus } from "lucide-react";
import { addLanguageToResume } from "@/backend/actions/resume.actions";
import { useToast } from "@/frontend/components/ui/use-toast";

const LanguagesForm = ({ params }: { params: { id: string } }) => {
  const { formData, handleInputChange } = useFormContext();
  const [languagesList, setLanguagesList] = useState(
    formData.languages && formData.languages.length > 0
      ? formData.languages
      : [
          {
            name: "",
            proficiency: "",
          },
        ]
  );
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleChange = (index: number, name: string, value: any) => {
    const newLanguagesList = [...languagesList];
    newLanguagesList[index][name] = value;
    setLanguagesList(newLanguagesList);

    handleInputChange({
      target: {
        name: "languages",
        value: newLanguagesList,
      },
    });
  };

  const AddNewLanguages = () => {
    const newLanguagesList = [
      ...languagesList,
      {
        name: "",
        proficiency: "",
      },
    ];
    setLanguagesList(newLanguagesList);

    handleInputChange({
      target: {
        name: "languages",
        value: newLanguagesList,
      },
    });
  };

  const RemoveLanguages = () => {
    const newLanguagesList = languagesList.slice(0, -1);
    setLanguagesList(newLanguagesList);

    handleInputChange({
      target: {
        name: "languages",
        value: newLanguagesList,
      },
    });
  };

  const onSave = async (e: any) => {
    e.preventDefault();

    setIsLoading(true);

    const result = await addLanguageToResume(params.id, formData.languages);

    if (result.success) {
      toast({
        title: "Information saved.",
        description: "Languages updated successfully.",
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
        Languages
      </h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Add languages you know
      </p>

      <div className="mt-5">
        {languagesList.map((item: any, index: number) => (
          <div
            key={index}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2 border rounded-lg p-3"
          >
            <div className="space-y-2">
              <label className="text-slate-700 font-semibold">Name:</label>
              <Input
                className="no-focus"
                defaultValue={item.name}
                placeholder="e.g. English, Spanish"
                onChange={(e: any) =>
                  handleChange(index, "name", e.target.value)
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-slate-700 font-semibold">Proficiency:</label>
              <Input
                className="no-focus"
                defaultValue={item.proficiency}
                placeholder="e.g. Native, Fluent, Beginner"
                onChange={(e: any) =>
                  handleChange(index, "proficiency", e.target.value)
                }
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex gap-2 justify-between">
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={AddNewLanguages}
            className="text-primary"
          >
            <Plus className="size-4 mr-2" /> Add More
          </Button>
          <Button
            variant="outline"
            onClick={RemoveLanguages}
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

export default LanguagesForm;
