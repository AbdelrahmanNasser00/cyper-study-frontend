import { NavLink } from "react-router-dom";
import { LayoutDashboard, Shield, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { getUserInitials } from "@/utils/courseHelpers";

function ProfileSideBar({ profileImage, name, email, role }) {
  const normalizedRole = (role || "student").toLowerCase();
  const dashboardPath =
    normalizedRole === "instructor"
      ? "/instructor/dashboard"
      : "/student/dashboard";

  const navItems = [
    { name: "Profile Information", to: "/profile/details", icon: User },
    { name: "Password & Security", to: "/profile/security", icon: Shield },
    { name: "Go to Dashboard", to: dashboardPath, icon: LayoutDashboard },
  ];

  return (
    <div className="rounded-3xl border bg-card p-6 shadow-2xs space-y-6">
      <div className="flex flex-col items-center text-center">
        <Avatar className="size-20 border-2 border-primary/20 mb-3">
          <AvatarImage
            src={profileImage || ""}
            alt={name || "User"}
            className="object-cover"
          />
          <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-xl">
            {getUserInitials(name)}
          </AvatarFallback>
        </Avatar>

        <h3 className="font-display font-bold text-lg text-foreground truncate max-w-full">
          {name || "Cyber Study Member"}
        </h3>
        {email && (
          <p className="text-xs text-muted-foreground truncate max-w-full mt-0.5">
            {email}
          </p>
        )}
        {role && (
          <Badge variant="secondary" className="mt-3 capitalize">
            {role}
          </Badge>
        )}
      </div>

      <nav className="space-y-1.5 pt-4 border-t">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`
              }
            >
              <Icon className="size-4 shrink-0" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export default ProfileSideBar;
