"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/frontend/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/frontend/components/ui/alert-dialog";
import { Loader2, MoreVertical } from "lucide-react";
import { useRouter } from "next-nprogress-bar";
import { deleteResume } from "@/backend/actions/resume.actions";
import { useToast } from "../ui/use-toast";
import { usePathname } from "next/navigation";

const ResumeCard = ({
  resume,
  refreshResumes,
}: {
  resume: any;
  refreshResumes: () => void;
}) => {
  if (!resume) {
    return (
      <div className="!bg-slate-100/50 relative aspect-[1/1.2] rounded-2xl shadow-sm border border-slate-200 flex flex-col hover:-translate-y-1 transition-all skeleton overflow-hidden">
        <div className="flex-1 flex items-center justify-center">
           <Loader2 className="h-8 w-8 text-slate-300 animate-spin" />
        </div>
        <div className="border-t border-slate-200 p-4 flex justify-between bg-white rounded-b-2xl h-14">
          <div className="h-4 bg-slate-200 rounded w-2/3"></div>
        </div>
      </div>
    );
  }

  const router = useRouter();
  const pathname = usePathname();
  const myResume = JSON.parse(resume);
  const [openAlert, setOpenAlert] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const onDelete = async () => {
    setIsLoading(true);

    const result = await deleteResume(myResume.resumeId, pathname);

    setIsLoading(false);
    setOpenAlert(false);

    if (result.success) {
      toast({
        title: "Information saved.",
        description: "Resume deleted successfully.",
        className: "bg-white",
      });

      refreshResumes();
    } else {
      toast({
        title: "Uh Oh! Something went wrong.",
        description: result?.error,
        variant: "destructive",
        className: "bg-white",
      });
    }
  };

  return (
    <div className="relative aspect-[1/1.2] flex flex-col hover:-translate-y-1 transition-all duration-300 group">
      <Link
        href={"/my-resume/" + myResume.resumeId + "/view"}
        className="flex-grow h-full"
      >
        <div
          className="bg-gradient-to-b from-slate-50 to-slate-100 rounded-t-2xl border border-b-0 border-slate-200 h-full relative overflow-hidden flex flex-col items-center justify-center shadow-inner"
          style={{ borderTopWidth: '4px', borderTopColor: myResume?.themeColor || '#3b82f6' }}
        >
          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          {/* Mock document icon inside the card */}
          <div className="w-20 h-28 bg-white rounded-md shadow-md border border-slate-200 flex flex-col p-3 space-y-2 transform transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-2 group-hover:shadow-lg relative z-10">
             <div className="w-full h-2 rounded-sm" style={{backgroundColor: myResume?.themeColor || '#cbd5e1'}}></div>
             <div className="w-3/4 h-1.5 bg-slate-100 rounded-sm"></div>
             <div className="w-full h-1.5 bg-slate-100 rounded-sm mt-2"></div>
             <div className="w-5/6 h-1.5 bg-slate-100 rounded-sm"></div>
             <div className="w-full h-1.5 bg-slate-100 rounded-sm"></div>
          </div>
        </div>
      </Link>

      <div className="border border-slate-200 p-4 flex items-center justify-between bg-white rounded-b-2xl shadow-sm group-hover:shadow-xl group-hover:shadow-slate-200/50 transition-all duration-300 z-10 relative">
        <div className="flex flex-col flex-1 overflow-hidden mr-3">
          <h2 className="text-sm font-bold text-slate-800 whitespace-nowrap overflow-hidden text-ellipsis">
            {myResume.title}
          </h2>
          <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-0.5">Resume</span>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="p-1.5 rounded-full hover:bg-slate-100 transition-colors">
            <MoreVertical className="h-4 w-4 cursor-pointer text-slate-500 hover:text-slate-800" />
          </DropdownMenuTrigger>

          <DropdownMenuContent>
            <DropdownMenuItem
              onClick={() =>
                router.push("/my-resume/" + myResume.resumeId + "/edit")
              }
            >
              Edit
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() =>
                router.push("/my-resume/" + myResume.resumeId + "/view")
              }
            >
              View
            </DropdownMenuItem>

            <DropdownMenuItem onClick={() => setOpenAlert(true)}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <AlertDialog open={openAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              account and remove your data from our server.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => setOpenAlert(false)}
              disabled={isLoading}
              className="no-focus"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={onDelete} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 size={20} className="animate-spin" /> &nbsp; Deleting
                </>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ResumeCard;
