import { useFormContext } from "@/frontend/context/FormProvider";
import { themeColors } from "@/frontend/utils";
import React from "react";

const LanguagesPreview = () => {
  const { formData } = useFormContext();

  return (
    <div className="my-6">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{
          color: formData?.themeColor || themeColors[0],
        }}
      >
        Language{formData?.languages?.length > 1 ? "s" : ""}
      </h2>
      <hr
        style={{
          borderColor: formData?.themeColor || themeColors[0],
        }}
      />

      <div className="grid grid-cols-2 gap-x-16 max-sm:gap-x-6 max-md:gap-x-10 gap-y-3 my-5">
        {formData?.languages?.map((language: any, index: number) => (
          <div
            key={index}
            className="flex items-center justify-between gap-3 border-b pb-1"
          >
            <h2 className="text-xs font-semibold">{language.name}</h2>
            <span className="text-xs text-gray-500">{language.proficiency}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LanguagesPreview;
