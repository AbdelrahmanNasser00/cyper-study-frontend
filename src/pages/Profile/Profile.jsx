import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { useGetProfileQuery } from "@/services/profileApi";
import { selectUserRole } from "@/store/Slices/authSlice";
import LoadingSpinner from "@/components/common/loadingSpinner";
import ProfileSideBar from "./Components/ProfileSideBar";

function Profile() {
  const jwtRole = useSelector(selectUserRole);
  const { data: profile, isLoading } = useGetProfileQuery();

  const [profileImage, setProfileImage] = useState(null);
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    role: jwtRole || "",
  });

  useEffect(() => {
    if (profile) {
      setProfileImage(profile.profilePicture || null);
      setProfileData({
        name: [profile.firstname, profile.lastname]
          .filter(Boolean)
          .join(" ")
          .trim(),
        email: profile.email || "",
        role: profile.role || jwtRole || "student",
      });
    }
  }, [profile, jwtRole]);

  if (isLoading && !profile) {
    return <LoadingSpinner fullScreen label="Loading account settings..." />;
  }

  return (
    <div className="py-10 md:py-14">
      <div className="container max-w-6xl space-y-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
            Account
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground">
            Account Settings
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            Manage your personal profile details, avatar, and password security.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-start gap-8">
          <aside className="w-full md:w-72 lg:w-80 shrink-0">
            <ProfileSideBar
              profileImage={profileImage}
              name={profileData.name}
              email={profileData.email}
              role={profileData.role}
            />
          </aside>

          <div className="flex-1 w-full min-w-0">
            <Outlet context={{ setProfileImage, setProfileData }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
