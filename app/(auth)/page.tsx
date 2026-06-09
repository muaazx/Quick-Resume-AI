"use client";

import Header from "@/frontend/components/layout/Header";
import { useUser } from "@clerk/nextjs";
import { 
  ArrowRight, 
  AtomIcon, 
  Edit, 
  Share2, 
  FileText, 
  CheckCircle2, 
  Sparkles,
  TrendingUp,
  Clock,
  ShieldCheck
} from "lucide-react";
import Link from "next/link";
import React from "react";

const Page = () => {
  const user = useUser();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 text-slate-800 antialiased font-sans">
      {/* Ambient Grid Background */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#e2e8f080_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f080_1px,transparent_1px)] bg-[size:24px_24px]">
        <div className="absolute left-1/2 right-0 top-0 -z-10 -translate-x-1/2 h-[600px] w-full max-w-7xl rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08)_0%,transparent_60%)]"></div>
      </div>
      
      {/* Light blobs */}
      <div className="absolute -top-40 -right-40 -z-10 h-[500px] w-[500px] rounded-full bg-blue-300 opacity-20 blur-[120px] animate-pulse [animation-duration:10s]"></div>
      <div className="absolute top-80 -left-40 -z-10 h-[500px] w-[500px] rounded-full bg-purple-300 opacity-20 blur-[120px] animate-pulse [animation-duration:12s]"></div>

      <Header />

      <main className="flex flex-col items-center">
        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-center pt-16 pb-20 px-6 text-center lg:pt-24 lg:pb-28 max-w-7xl mx-auto w-full">
          {/* Sub-badge */}
          <div className="inline-flex items-center rounded-full border border-slate-200/80 bg-white/80 px-4 py-1.5 text-xs font-semibold text-slate-700 mb-8 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-primary-200">
            <span className="flex h-2 w-2 rounded-full bg-primary-500 mr-2 animate-pulse"></span>
            <span className="bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent">AI-Powered Resume Builder 2.0</span>
          </div>
          
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl lg:text-7xl max-w-5xl mx-auto leading-[1.15]">
            Build Your Dream Resume with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 via-indigo-600 to-blue-500">
              Quick Resume
            </span>
          </h1>
          
          <p className="mb-10 text-lg font-medium text-slate-500 lg:text-xl sm:px-16 xl:px-48 max-w-3xl mx-auto leading-relaxed">
            Effortlessly craft a professional, recruiter-approved, and ATS-friendly resume in minutes. Stand out to top employers and land interviews fast.
          </p>
          
          {/* CTAs */}
          <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-6 z-10">
            <Link
              href={`${!user?.isSignedIn ? "/sign-up" : "/dashboard"}`}
              className="group relative flex h-14 items-center justify-center rounded-full bg-slate-950 px-8 font-semibold text-white transition-all hover:bg-slate-900 hover:shadow-lg hover:shadow-slate-950/20 hover:scale-[1.02] active:scale-95 duration-200"
            >
              Get Started for Free
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#learn-more"
              className="group relative flex h-14 items-center justify-center rounded-full border border-slate-200 bg-white/70 backdrop-blur-sm px-8 font-semibold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50 hover:scale-[1.02] active:scale-95 duration-200"
            >
              See How It Works
            </Link>
          </div>

          {/* Stunning Mockup with Interactive Floating UI Elements */}
          <div className="mt-16 relative w-full max-w-4xl mx-auto px-4 sm:px-6 z-20 group">
            {/* Glowing backdrop effect behind the image */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-primary-500 via-indigo-500 to-purple-500 opacity-20 blur-3xl transition-all duration-700 group-hover:opacity-35 group-hover:blur-[40px] animate-pulse"></div>
            
            {/* Image container with glassmorphism border */}
            <div className="relative rounded-2xl border border-white/60 bg-white/30 backdrop-blur-md shadow-2xl p-2 md:p-3 overflow-hidden transform transition-all duration-500 hover:scale-[1.01] hover:shadow-primary-500/10">
              <img 
                src="/hero-resume.png" 
                alt="Quick Resume AI Builder Mockup" 
                className="w-full rounded-xl object-cover shadow-inner bg-slate-100" 
              />
            </div>

            {/* Floating Element 1: ATS Score */}
            <div className="absolute -top-6 -left-6 md:-left-12 bg-white/95 backdrop-blur-md border border-slate-200/80 p-4 rounded-2xl shadow-xl flex items-center space-x-3 animate-bounce [animation-duration:6s] select-none hover:scale-105 transition-transform duration-300 max-sm:hidden">
              <div className="relative flex items-center justify-center w-12 h-12 rounded-full border-4 border-emerald-500 text-emerald-600 font-bold text-sm bg-emerald-50">
                98%
              </div>
              <div className="text-left">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">ATS Optimization</p>
                <p className="text-sm font-bold text-slate-800">Excellent Pass Rate</p>
              </div>
            </div>

            {/* Floating Element 2: AI Suggestions */}
            <div className="absolute -bottom-6 -right-6 md:-right-12 bg-white/95 backdrop-blur-md border border-slate-200/80 p-4 rounded-2xl shadow-xl flex flex-col space-y-1.5 animate-bounce [animation-duration:8s] select-none hover:scale-105 transition-transform duration-300 max-sm:hidden max-w-[210px] text-left">
              <div className="flex items-center space-x-2">
                <span className="flex h-2 w-2 rounded-full bg-primary-500 animate-ping"></span>
                <span className="text-xs font-bold text-slate-800 flex items-center">
                  <Sparkles className="w-3 h-3 text-primary-500 mr-1" />
                  AI Resume Copilot
                </span>
              </div>
              <p className="text-xs text-slate-500 italic">"Strong action verb added to your latest experience!"</p>
            </div>
          </div>
        </section>

        {/* Stats / Trust Section */}
        <section className="relative w-full py-16 px-6 bg-white border-y border-slate-100">
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center p-4 rounded-xl hover:bg-slate-50 transition-colors duration-200">
              <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 mb-4 shadow-sm">
                <Edit className="w-6 h-6" />
              </div>
              <span className="text-4xl font-extrabold text-slate-900 tracking-tight">15k+</span>
              <span className="text-sm font-semibold text-slate-500 mt-2">Resumes Created</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-xl hover:bg-slate-50 transition-colors duration-200">
              <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-4 shadow-sm">
                <TrendingUp className="w-6 h-6" />
              </div>
              <span className="text-4xl font-extrabold text-slate-900 tracking-tight">99.2%</span>
              <span className="text-sm font-semibold text-slate-500 mt-2">ATS Pass Rate</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-xl hover:bg-slate-50 transition-colors duration-200">
              <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 mb-4 shadow-sm">
                <Clock className="w-6 h-6" />
              </div>
              <span className="text-4xl font-extrabold text-slate-900 tracking-tight">10 min</span>
              <span className="text-sm font-semibold text-slate-500 mt-2">Avg. Creation Time</span>
            </div>
            <div className="flex flex-col items-center p-4 rounded-xl hover:bg-slate-50 transition-colors duration-200">
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 mb-4 shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-4xl font-extrabold text-slate-900 tracking-tight">100%</span>
              <span className="text-sm font-semibold text-slate-500 mt-2">Secure & Private</span>
            </div>
          </div>
        </section>

        {/* Features / How it works Section */}
        <section className="relative w-full py-24 px-6 lg:px-12 bg-slate-50" id="learn-more">
          <div className="mx-auto max-w-screen-xl">
            <div className="text-center mb-20">
              <h2 className="mb-3 text-xs font-bold tracking-widest text-primary-600 uppercase">
                Simple & Fast
              </h2>
              <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Create Your Resume in 3 Simple Steps
              </h3>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                Our intuitive workspace guides you seamlessly through layout, content suggestions, and exports.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 relative">
              {/* Connecting line for desktop */}
              <div className="hidden md:block absolute top-16 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-transparent via-slate-200 to-transparent z-0"></div>

              {/* Step 1 */}
              <div className="group relative z-10 flex flex-col items-center text-center p-8 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 shadow-sm ring-1 ring-slate-100 transition-transform duration-300 group-hover:scale-110">
                  <AtomIcon className="h-8 w-8" />
                </div>
                <div className="absolute top-6 right-8 text-5xl font-black text-slate-100/70 select-none group-hover:text-primary-100/50 transition-colors duration-300">01</div>
                <h4 className="mb-3 text-xl font-bold text-slate-900">Choose Styling</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Start with a beautifully balanced professional layout. Customize theme colors and typography sizes to match your industry styles.
                </p>
              </div>

              {/* Step 2 */}
              <div className="group relative z-10 flex flex-col items-center text-center p-8 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 shadow-sm ring-1 ring-slate-100 transition-transform duration-300 group-hover:scale-110">
                  <Edit className="h-8 w-8" />
                </div>
                <div className="absolute top-6 right-8 text-5xl font-black text-slate-100/70 select-none group-hover:text-indigo-100/50 transition-colors duration-300">02</div>
                <h4 className="mb-3 text-xl font-bold text-slate-900">Update Info & AI Help</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Input your career details smoothly. Use AI recommendations to craft strong experience descriptions and avoid common writing mistakes.
                </p>
              </div>

              {/* Step 3 */}
              <div className="group relative z-10 flex flex-col items-center text-center p-8 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-purple-600 shadow-sm ring-1 ring-slate-100 transition-transform duration-300 group-hover:scale-110">
                  <Share2 className="h-8 w-8" />
                </div>
                <div className="absolute top-6 right-8 text-5xl font-black text-slate-100/70 select-none group-hover:text-purple-100/50 transition-colors duration-300">03</div>
                <h4 className="mb-3 text-xl font-bold text-slate-900">Share & Download</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Save your draft instantly. Generate a secure, public web link to share or download a recruiter-ready, high-resolution PDF resume.
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* CTA Section */}
        <section className="w-full py-24 bg-slate-950 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-400 via-transparent to-transparent"></div>
          <div className="relative mx-auto max-w-4xl px-6 text-center z-10">
            <h2 className="mb-6 text-3xl font-extrabold text-white md:text-5xl tracking-tight">
              Ready to Stand Out to Employers?
            </h2>
            <p className="mb-10 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-medium">
              Join thousands of job seekers who built professional resumes and landed interviews at top firms.
            </p>
            <Link
              href={`${!user?.isSignedIn ? "/sign-up" : "/dashboard"}`}
              className="inline-flex h-14 items-center justify-center rounded-full bg-white px-10 font-bold text-slate-950 shadow-lg hover:bg-slate-100 hover:scale-[1.02] active:scale-95 transition-all duration-200"
            >
              Build Your Resume Now
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-screen-xl flex-col items-center justify-between p-8 sm:flex-row">
          <div className="flex items-center space-x-2 text-xl font-bold text-slate-900 mb-4 sm:mb-0">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 text-white shadow-sm">
              <FileText className="h-4.5 w-4.5" />
            </div>
            <span>Quick Resume</span>
          </div>
          <div className="text-sm font-medium text-slate-500">
            © {new Date().getFullYear()} Quick Resume. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Page;
