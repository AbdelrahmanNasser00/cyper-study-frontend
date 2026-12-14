import { NavLink, useLocation } from "react-router-dom";
import {
  BookOpen,
  ChevronRight,
  DollarSign,
  LayoutDashboard,
  PlusCircle,
  Tag,
} from "lucide-react";

const navItems = [
  {
    name: "Overview",
    to: "/instructor/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "My Courses",
    to: "/instructor/courses",
    icon: BookOpen,
  },
  {
    name: "Earnings",
    to: "/instructor/earnings",
    icon: DollarSign,
  },
  {
    name: "Coupons",
    to: "/instructor/coupons",
    icon: Tag,
    matchPrefix: ["/instructor/coupons", "/instructor/coupon/"],
  },
];

const Sidebar = () => {
  const { pathname } = useLocation();

  return (
    <div className="rounded-3xl border bg-card p-4 sm:p-5 shadow-2xs space-y-4">
      <div className="hidden lg:block px-2 pb-2 border-b">
        <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
          Creator Studio
        </p>
        <h2 className="font-display font-bold text-lg text-foreground">
          Instructor Panel
        </h2>
      </div>

      <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
        {navItems.map((item) => {
          const Icon = item.icon;
          const customActive = item.matchPrefix
            ? item.matchPrefix.some((p) => pathname.startsWith(p))
            : null;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => {
                const active = customActive ?? isActive;
                return `flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`;
              }}
            >
              <span className="inline-flex items-center gap-2.5">
                <Icon className="size-4 shrink-0" />
                <span>{item.name}</span>
              </span>
              <ChevronRight className="hidden lg:block size-4 opacity-60" />
            </NavLink>
          );
        })}
      </nav>

      <div className="hidden lg:block pt-3 border-t">
        <NavLink
          to="/instructor/courses/new"
          className="flex items-center justify-center gap-2 w-full rounded-xl border border-dashed border-primary/40 bg-primary/5 hover:bg-primary/10 text-primary px-3 py-2.5 text-xs font-semibold transition-colors"
        >
          <PlusCircle className="size-4" />
          New Course
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
