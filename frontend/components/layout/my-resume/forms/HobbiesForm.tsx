"use client";

import { Button } from "@/frontend/components/ui/button";
import { Textarea } from "@/frontend/components/ui/textarea";
import { useToast } from "@/frontend/components/ui/use-toast";
import { updateResume } from "@/backend/actions/resume.actions";
import { useFormContext } from "@/frontend/context/FormProvider";
import { Loader2 } from "lucide-react";
import React, { useState } from "react";

const HobbiesForm = ({ params }: { params: { id: string } }) => {
  const { formData, handleInputChange } = useFormContext();
  const [hobbies, setHobbies] = useState(formData?.hobbies || "");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleHobbiesChange = (e: any) => {
    const newHobbies = e.target.value;
    setHobbies(newHobbies);

    handleInputChange({
      target: {
        name: "hobbies",
        value: newHobbies,
      },
    });
  };

  const onSave = async (e: any) => {
    e.preventDefault();

    setIsLoading(true);

    const updates = {
      hobbies: formData?.hobbies,
    };

    const result = await updateResume({
      resumeId: params.id,
      updates: updates,
    });

    if (result.success) {
      toast({
        title: "Information saved.",
        description: "Hobbies updated successfully.",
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
    <div>
      <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
        <h2 className="text-lg font-semibold leading-none tracking-tight">
          Hobbies & Interests
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Add your hobbies and other interests outside of work
        </p>

        <form className="mt-5 space-y-2" onSubmit={onSave}>
          <div className="flex justify-between items-end">
            <label className=" text-slate-700 font-semibold">Hobbies:</label>
          </div>
          <Textarea
            className="no-focus min-h-[8em]"
            required
            value={hobbies}
            placeholder="e.g. Reading books, Coding, Travelling, Playing chess, Swimming"
            onChange={handleHobbiesChange}
            defaultValue={formData?.hobbies || ""}
          />
          <div className="flex justify-end">
            <Button
              className="mt-3 bg-primary-700 hover:bg-primary-800 text-white"
              type="submit"
              disabled={isLoading}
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
        </form>
      </div>
    </div>
  );
};

export default HobbiesForm;
