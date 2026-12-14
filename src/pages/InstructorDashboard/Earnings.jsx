import React from "react";
import { Link } from "react-router-dom";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Plus, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/common/loadingSpinner";
import { useGetMonthlyEarningsQuery } from "@/services/dashboardApi";
import { useStats } from "@/context/statsContext";
import StatsCard from "./components/StatsCard";

const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const MyEarnings = () => {
  const { stats, loading } = useStats();
  const { data: earningsData = [], isLoading } = useGetMonthlyEarningsQuery();

  if (loading || isLoading) {
    return <LoadingSpinner label="Loading revenue analytics..." />;
  }

  const earnings = Array.isArray(earningsData) ? earningsData : [];
  const availableYears = [...new Set(earnings.map((e) => Number(e.year)).filter(Boolean))];
  const year =
    availableYears.length > 0
      ? Math.max(...availableYears)
      : new Date().getFullYear();

  const monthlyEarnings = MONTH_LABELS.map((label, idx) => {
    const month = idx + 1;
    const found = earnings.find(
      (item) => Number(item.month) === month && Number(item.year) === year
    );
    return {
      name: label,
      totalEarnings: found ? Number(found.totalEarnings) || 0 : 0,
    };
  });

  const yearTotal = monthlyEarnings.reduce(
    (sum, m) => sum + m.totalEarnings,
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
            Earnings &amp; Revenue
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Monthly gross course revenue for {year}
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

      <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <TrendingUp className="size-5" />
            </span>
            <div>
              <h2 className="font-display font-bold text-lg sm:text-xl">
                Monthly Revenue ({year})
              </h2>
              <p className="text-xs text-muted-foreground">
                Year-to-date total:{" "}
                <strong className="text-foreground">
                  ${yearTotal.toFixed(2)}
                </strong>
              </p>
            </div>
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={monthlyEarnings}
              margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b55e6" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(148, 163, 184, 0.2)"
              />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => `$${v}`}
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value) => [
                  `$${Number(value).toFixed(2)}`,
                  "Earnings",
                ]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid rgba(148, 163, 184, 0.25)",
                  backgroundColor: "var(--popover)",
                  color: "var(--popover-foreground)",
                }}
              />
              <Area
                type="monotone"
                dataKey="totalEarnings"
                stroke="#3b55e6"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#revenueFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default MyEarnings;
