"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import { FileText } from "lucide-react";
import Link from "next/link";
import React from "react";

const Header = () => {
  const user = useUser();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/70 backdrop-blur-md transition-all duration-300">
      <nav className="px-4 sm:px-6 py-3">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-600 to-blue-500 text-white shadow-sm shadow-primary-500/20 group-hover:scale-105 transition-all duration-300">
              <FileText className="h-5 w-5" />
            </div>
            <span className="self-center text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-800 tracking-tight group-hover:opacity-90 transition-opacity">
              Quick Resume
            </span>
          </Link>
          <div className="flex items-center lg:order-2 space-x-2">
            {user?.isLoaded && !user?.isSignedIn ? (
              <Link
                href="/sign-in"
                className="text-slate-600 hover:text-slate-900 font-semibold rounded-full text-sm px-4 py-2 transition-all duration-200 hover:bg-slate-100/80 focus:outline-none"
              >
                Log in
              </Link>
            ) : (
              <>
                <div className="mr-3 h-full items-center align-middle flex max-md:hidden justify-center">
                  <UserButton showName={true} />
                </div>
                <div className="mr-3 h-full items-center align-middle hidden max-md:flex justify-center">
                  <UserButton showName={false} />
                </div>
              </>
            )}
            <Link
              href={`${!user?.isSignedIn ? "/sign-up" : "/dashboard"}`}
              className="inline-flex h-9 items-center justify-center rounded-full bg-slate-950 hover:bg-slate-800 px-5 text-xs font-semibold text-white shadow-sm transition-all hover:shadow-md hover:scale-[1.02] active:scale-95 duration-200 focus:outline-none"
            >
              {!user?.isSignedIn ? "Get started" : "Dashboard"}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
