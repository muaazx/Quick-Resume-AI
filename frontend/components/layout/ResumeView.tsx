"use client";

import Header from "@/frontend/components/layout/Header";
import { Button } from "@/frontend/components/ui/button";
import { FormProvider, useFormContext } from "@/frontend/context/FormProvider";
import { RWebShare } from "react-web-share";
import React from "react";
import ResumePreview from "@/frontend/components/layout/my-resume/ResumePreview";
import { usePathname } from "next/navigation";
import PageWrapper from "@/frontend/components/common/PageWrapper";
import { 
  DownloadIcon, 
  Share2Icon, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  ListChecks, 
  Sparkles,
  Info
} from "lucide-react";
import { evaluateResume } from "@/lib/ats-evaluator";

const FinalResumeView = ({
  params,
  isOwnerView,
}: {
  params: { id: string };
  isOwnerView: boolean;
}) => {
  return (
    <PageWrapper>
      <FormProvider params={params}>
        <ResumeViewContent params={params} isOwnerView={isOwnerView} />
      </FormProvider>
    </PageWrapper>
  );
};

const ResumeViewContent = ({
  params,
  isOwnerView,
}: {
  params: { id: string };
  isOwnerView: boolean;
}) => {
  const path = usePathname();
  const { formData } = useFormContext();

  const handleDownload = () => {
    window.print();
  };

  // Evaluate the resume score using KNN
  const evaluation = React.useMemo(() => {
    return evaluateResume(formData || {});
  }, [formData]);

  const scoreColorClass = 
    evaluation.score >= 80 
      ? "text-emerald-600 stroke-emerald-500" 
      : evaluation.score >= 60 
      ? "text-amber-600 stroke-amber-500" 
      : "text-rose-600 stroke-rose-500";

  const scoreBgColorClass = 
    evaluation.score >= 80 
      ? "bg-emerald-50 border-emerald-100" 
      : evaluation.score >= 60 
      ? "bg-amber-50 border-amber-100" 
      : "bg-rose-50 border-rose-100";

  // SVG circular properties
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (evaluation.score / 100) * circumference;

  return (
    <>
      <div id="no-print">
        <Header />
        <div className="my-10 mx-4 sm:mx-10 md:mx-20 lg:mx-36">
          {isOwnerView ? (
            <div className="space-y-8">
              <div>
                <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900">
                  Congrats! Your Ultimate AI Resume is Ready!
                </h2>
                <p className="text-center text-slate-600 mt-2 max-w-2xl mx-auto text-sm md:text-base">
                  You can download your resume or share its unique URL with hiring managers.
                </p>
              </div>

              {/* KNN ATS Score Evaluator Dashboard */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 md:p-8 shadow-xl max-w-4xl mx-auto animate-fade-in">
                <div className="flex flex-wrap md:flex-nowrap gap-8 items-center border-b border-slate-100 pb-8">
                  {/* Radial Score Gauge */}
                  <div className="flex flex-col items-center justify-center w-full md:w-1/3">
                    <div className="relative w-36 h-36 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        {/* Background Track */}
                        <circle
                          cx="50"
                          cy="50"
                          r={radius}
                          className="stroke-slate-100 fill-none"
                          strokeWidth="8"
                        />
                        {/* Animated Progress Ring */}
                        <circle
                          cx="50"
                          cy="50"
                          r={radius}
                          className={`fill-none transition-all duration-1000 ease-out ${scoreColorClass}`}
                          strokeWidth="8"
                          strokeDasharray={circumference}
                          strokeDashoffset={strokeDashoffset}
                          strokeLinecap="round"
                        />
                      </svg>
                      {/* Score Text */}
                      <div className="absolute flex flex-col items-center justify-center">
                        <span className="text-3xl font-black text-slate-800">{evaluation.score}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ATS Score</span>
                      </div>
                    </div>
                    <div className={`mt-4 px-4 py-1.5 rounded-full border text-xs font-bold ${scoreBgColorClass}`}>
                      {evaluation.score >= 80 ? "Optimized & Ready" : evaluation.score >= 60 ? "Good (Needs Tweaks)" : "Low Optimization"}
                    </div>
                  </div>

                  {/* Subscores & KNN Classification */}
                  <div className="w-full md:w-2/3 space-y-4">
                    <div className="flex items-center space-x-2 text-slate-800">
                      <Cpu className="w-5 h-5 text-primary-600 animate-pulse" />
                      <span className="font-extrabold text-sm uppercase tracking-wider">KNN Matching Metrics</span>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {Object.entries({
                        "Completeness": evaluation.subScores.completeness,
                        "Skills Density": evaluation.subScores.skills,
                        "Experience Level": evaluation.subScores.experience,
                        "Keyword Relevance": evaluation.subScores.relevance
                      }).map(([label, val]) => (
                        <div key={label} className="space-y-1.5 bg-slate-50/50 border border-slate-100 rounded-xl p-3">
                          <div className="flex justify-between text-xs font-bold text-slate-600">
                            <span>{label}</span>
                            <span>{val}%</span>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full rounded-full transition-all duration-700" 
                              style={{ 
                                width: `${val}%`,
                                backgroundColor: evaluation.score >= 80 ? '#10b981' : evaluation.score >= 60 ? '#f59e0b' : '#ef4444'
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="text-[11px] font-medium text-slate-400 flex items-center space-x-1.5 bg-slate-50 p-2.5 rounded-lg border border-slate-200/50">
                      <Info className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span>KNN Model matched your profile with the <b>{evaluation.detectedRole}</b> industry standards.</span>
                    </div>
                  </div>
                </div>

                {/* Optimization Tips & Keyword Overlaps */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                  {/* Actionable recommendations */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 font-bold text-slate-800 text-sm">
                      <ListChecks className="w-4 h-4 text-primary-500" />
                      <span>ATS Optimization Roadmap</span>
                    </div>
                    <div className="space-y-2.5 max-h-[200px] overflow-y-auto pr-2">
                      {evaluation.recommendations.map((rec, i) => {
                        const isSuccess = evaluation.score >= 85 && i === 0 && rec.includes("optimized");
                        return (
                          <div key={i} className="flex items-start space-x-2.5 text-xs text-slate-600 leading-relaxed bg-slate-50/30 border border-slate-100 rounded-xl p-3 hover:bg-slate-50 transition-colors">
                            <span className={`flex-shrink-0 w-5 h-5 rounded-md flex items-center justify-center mt-0.5 ${
                              isSuccess ? 'bg-emerald-50 text-emerald-500' : 'bg-amber-50 text-amber-500'
                            }`}>
                              {isSuccess ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                            </span>
                            <span>{rec}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Keywords mapping */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 font-bold text-slate-800 text-sm">
                      <Sparkles className="w-4 h-4 text-indigo-500" />
                      <span>Industry Keyword Overlap ({evaluation.matchedKeywords.length} Matched)</span>
                    </div>

                    <div className="space-y-3">
                      {evaluation.matchedKeywords.length > 0 && (
                        <div className="space-y-1.5">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Matched Keywords</p>
                          <div className="flex flex-wrap gap-1.5">
                            {evaluation.matchedKeywords.map(kw => (
                              <span key={kw} className="text-[10px] font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md border border-emerald-100 flex items-center">
                                ✓ {kw}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {evaluation.missingKeywords.length > 0 && (
                        <div className="space-y-1.5">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Missing Target Keywords</p>
                          <div className="flex flex-wrap gap-1.5">
                            {evaluation.missingKeywords.map(kw => (
                              <span key={kw} className="text-[10px] font-semibold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md border border-slate-200">
                                + {kw}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-center text-xs text-slate-400 max-w-xl mx-auto font-light leading-relaxed">
                For better print quality, adjust your browser's print
                settings: save as PDF, disable headers/footers, set
                margins to none, and enable background graphics.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-center text-2xl font-bold">
                Resume Preview
              </h2>
              <p className="text-center text-gray-600">
                You are currently viewing a preview of someone else's resume.
              </p>
              <p className="text-center text-sm text-gray-500 font-light">
                For the ultimate experience, create your own AI-generated
                resume.
              </p>
            </>
          )}
          
          {/* Action buttons */}
          <div className="flex max-sm:flex-col justify-center gap-8 my-10">
            <Button
              className="flex px-12 py-6 gap-2 rounded-full bg-slate-950 hover:bg-slate-800 text-white shadow-md transition-transform hover:scale-[1.02] duration-200"
              onClick={handleDownload}
            >
              <DownloadIcon className="size-6" /> Download PDF
            </Button>
            <RWebShare
              data={{
                text: "Hello everyone, check out my resume by clicking the link!",
                url: `${process.env.BASE_URL}/${path}`,
                title: `${formData?.firstName} ${formData?.lastName}'s Resume`,
              }}
              onClick={() => console.log("Shared successfully!")}
            >
              <Button className="flex px-12 py-6 gap-2 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-800 shadow-sm transition-transform hover:scale-[1.02] duration-200">
                <Share2Icon className="size-6" /> Share URL
              </Button>
            </RWebShare>
          </div>
        </div>
      </div>
      
      {/* Printable Resume Sheet */}
      <div className="px-10 pt-4 pb-16 max-sm:px-5 max-sm:pb-8 print:p-0">
        <div id="print-area">
          <ResumePreview />
        </div>
      </div>
    </>
  );
};

export default FinalResumeView;
