import { useFormContext } from "@/frontend/context/FormProvider";
import { themeColors } from "@/frontend/utils";
import React from "react";

const HobbiesPreview = () => {
  const { formData } = useFormContext();

  if (!formData?.hobbies || formData?.hobbies.trim() === "") {
    return null;
  }

  // Split by comma or semicolon if present, otherwise treat as single list
  const hobbiesList = formData.hobbies
    .split(/[,;]+/)
    .map((item: string) => item.trim())
    .filter((item: string) => item.length > 0);

  return (
    <div className="my-6">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{
          color: formData?.themeColor || themeColors[0],
        }}
      >
        Hobbies & Interests
      </h2>
      <hr
        style={{
          borderColor: formData?.themeColor || themeColors[0],
        }}
      />

      <div className="flex flex-wrap gap-2 justify-center my-4">
        {hobbiesList.length > 0 ? (
          hobbiesList.map((hobby: string, index: number) => (
            <span
              key={index}
              className="text-xs font-semibold px-3 py-1 rounded-full border bg-slate-50 text-gray-700"
              style={{
                borderColor: formData?.themeColor || themeColors[0],
              }}
            >
              {hobby}
            </span>
          ))
        ) : (
          <p className="text-xs text-gray-600 text-center w-full">{formData.hobbies}</p>
        )}
      </div>
    </div>
  );
};

export default HobbiesPreview;
