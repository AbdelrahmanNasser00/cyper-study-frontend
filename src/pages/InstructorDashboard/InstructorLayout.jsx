import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";

const InstructorLayout = () => {
  return (
    <div className="py-8 md:py-10">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-start gap-8">
          <aside className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24">
            <Sidebar />
          </aside>
          <div className="flex-1 w-full min-w-0 space-y-6">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorLayout;
