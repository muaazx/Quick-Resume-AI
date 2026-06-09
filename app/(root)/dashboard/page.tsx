import PageWrapper from "@/frontend/components/common/PageWrapper";
import DashboardCards from "@/frontend/components/layout/DashboardCards";
import Header from "@/frontend/components/layout/Header";
import React from "react";

const Dashboard = () => {
  return (
    <PageWrapper>
      <Header />
      <div className="relative overflow-hidden bg-slate-50 min-h-[calc(100vh-80px)] pb-20">
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-primary-100/50 to-transparent -z-10"></div>
        <div className="max-w-7xl mx-auto pt-12 px-6 md:px-12 lg:px-16">
          <div className="mb-12 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Your Resume Dashboard
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              Create, edit, and manage your personalized resumes in one place. Build a professional profile that stands out to employers.
            </p>
          </div>
          <DashboardCards />
        </div>
      </div>
    </PageWrapper>
  );
};

export default Dashboard;
