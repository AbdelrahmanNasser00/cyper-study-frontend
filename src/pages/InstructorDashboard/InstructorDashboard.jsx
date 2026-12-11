import React from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/common/loadingSpinner";
import { useStats } from "@/context/statsContext";
import WelcomeSection from "./components/WelcomeSection";
import TipsSection from "./components/TipsSection";
import StatsCard from "./components/StatsCard";

const Dashboard = () => {
  const { stats, loading } = useStats();

  if (loading) return <LoadingSpinner label="Loading studio metrics..." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
            Instructor Overview
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            At-a-glance summary of your teaching impact and revenue
          </p>
        </div>

        <Button asChild className="rounded-xl">
          <Link to="/instructor/courses/new">
            <Plus className="size-4" />
            Create New Course
          </Link>
        </Button>
      </div>

      <StatsCard stats={stats} />
      <WelcomeSection />
      <TipsSection />
    </div>
  );
};

export default Dashboard;
