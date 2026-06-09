import { useFormContext } from "@/frontend/context/FormProvider";
import React from "react";

const SummaryPreview = () => {
  const { formData } = useFormContext();

  return <p className="text-xs text-justify">{formData?.summary}</p>;
};

export default SummaryPreview;
