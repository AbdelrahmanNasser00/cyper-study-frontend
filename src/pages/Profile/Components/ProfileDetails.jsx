import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { toast } from "sonner";
import { Camera, Pencil, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LoadingSpinner from "@/components/common/loadingSpinner";
import {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useUpdateProfilePictureMutation,
} from "@/services/profileApi";
import { getUserInitials } from "@/utils/courseHelpers";

function ProfileDetails() {
  const outletCtx = useOutletContext() || {};
  const { setProfileImage, setProfileData } = outletCtx;

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    bio: "",
    personalImg: null,
    previewImg: null,
  });
  const [formErrors, setFormErrors] = useState({});

  const { data: profile, isLoading } = useGetProfileQuery();
  const [updateProfile, { isLoading: isSavingProfile }] =
    useUpdateProfileMutation();
  const [updateProfilePicture, { isLoading: isSavingPicture }] =
    useUpdateProfilePictureMutation();

  const isSaving = isSavingProfile || isSavingPicture;

  const syncFromProfile = (p) => {
    if (!p) return;
    setFormData({
      firstname: p.firstname || "",
      lastname: p.lastname || "",
      email: p.email || "",
      bio: p.bio || "",
      personalImg: null,
      previewImg: p.profilePicture || null,
    });
    setProfileImage?.(p.profilePicture || null);
    setProfileData?.((prev) => ({
      ...prev,
      name: [p.firstname, p.lastname].filter(Boolean).join(" ").trim(),
      email: p.email || "",
      role: p.role || prev?.role || "student",
    }));
  };

  useEffect(() => {
    if (profile) {
      syncFromProfile(profile);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile]);

  useEffect(() => {
    const currentPreview = formData.previewImg;
    return () => {
      if (currentPreview && currentPreview.startsWith("blob:")) {
        URL.revokeObjectURL(currentPreview);
      }
    };
  }, [formData.previewImg]);

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setFormData((prev) => ({
        ...prev,
        personalImg: file,
        previewImg: previewUrl,
      }));
    }
  }

  function validateForm() {
    const errors = {};
    if (!formData.firstname.trim()) {
      errors.firstname = "First name is required.";
    }
    if (!formData.lastname.trim()) {
      errors.lastname = "Last name is required.";
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "A valid email address is required.";
    }
    return errors;
  }

  async function handleSave(e) {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      await updateProfile({
        firstname: formData.firstname.trim(),
        lastname: formData.lastname.trim(),
        email: formData.email.trim(),
        bio: formData.bio.trim(),
      }).unwrap();

      setProfileData?.((prev) => ({
        ...prev,
        name: `${formData.firstname.trim()} ${formData.lastname.trim()}`,
        email: formData.email.trim(),
      }));

      if (formData.personalImg) {
        const response = await updateProfilePicture(
          formData.personalImg
        ).unwrap();
        const newUrl =
          response?.imageUrl || response?.profilePicture || formData.previewImg;
        setProfileImage?.(newUrl);
        setFormData((prev) => ({
          ...prev,
          personalImg: null,
          previewImg: newUrl,
        }));
      }

      setFormErrors({});
      setIsEditing(false);
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(
        error?.data?.message || "Failed to update profile. Please try again."
      );
    }
  }

  function handleCancel() {
    syncFromProfile(profile);
    setFormErrors({});
    setIsEditing(false);
  }

  if (isLoading) {
    return <LoadingSpinner label="Loading profile details..." />;
  }

  const fullName = [formData.firstname, formData.lastname]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs">
      <div className="flex items-center justify-between gap-4 pb-6 border-b">
        <div>
          <h2 className="font-display font-bold text-xl sm:text-2xl">
            Profile Information
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Your public identity shown on reviews, courses, and certificates.
          </p>
        </div>

        {!isEditing && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(true)}
          >
            <Pencil className="size-4" />
            Edit Profile
          </Button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="mt-6 space-y-5">
          {/* Avatar Picker */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-2">
            <Avatar className="size-20 border-2 border-primary/20">
              <AvatarImage
                src={formData.previewImg || ""}
                alt={fullName}
                className="object-cover"
              />
              <AvatarFallback className="bg-primary/10 text-primary font-display font-bold text-xl">
                {getUserInitials(fullName)}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-1.5">
              <Label
                htmlFor="personalImg"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border bg-background hover:bg-accent text-xs font-semibold cursor-pointer"
              >
                <Camera className="size-4 text-primary" />
                Upload New Photo
              </Label>
              <input
                id="personalImg"
                type="file"
                name="personalImg"
                accept="image/*"
                onChange={handleImageChange}
                className="sr-only"
              />
              <p className="text-xs text-muted-foreground">
                JPG, PNG, or WebP recommended (square aspect ratio).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstname">First Name</Label>
              <Input
                id="firstname"
                type="text"
                name="firstname"
                value={formData.firstname}
                onChange={handleInputChange}
                className="h-11 rounded-xl bg-background"
              />
              {formErrors.firstname && (
                <p className="text-xs text-destructive">
                  {formErrors.firstname}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastname">Last Name</Label>
              <Input
                id="lastname"
                type="text"
                name="lastname"
                value={formData.lastname}
                onChange={handleInputChange}
                className="h-11 rounded-xl bg-background"
              />
              {formErrors.lastname && (
                <p className="text-xs text-destructive">
                  {formErrors.lastname}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="h-11 rounded-xl bg-background"
            />
            {formErrors.email && (
              <p className="text-xs text-destructive">{formErrors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio (Optional)</Label>
            <Textarea
              id="bio"
              name="bio"
              rows={4}
              placeholder="Tell learners or instructors a bit about your background and goals..."
              value={formData.bio}
              onChange={handleInputChange}
              className="rounded-xl bg-background"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={isSaving}
            >
              <X className="size-4" />
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving}>
              <Save className="size-4" />
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      ) : (
        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="rounded-2xl border bg-background/50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              First Name
            </dt>
            <dd className="mt-1 font-medium text-base text-foreground">
              {formData.firstname || "—"}
            </dd>
          </div>

          <div className="rounded-2xl border bg-background/50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Last Name
            </dt>
            <dd className="mt-1 font-medium text-base text-foreground">
              {formData.lastname || "—"}
            </dd>
          </div>

          <div className="sm:col-span-2 rounded-2xl border bg-background/50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Email Address
            </dt>
            <dd className="mt-1 font-medium text-base text-foreground break-all">
              {formData.email || "—"}
            </dd>
          </div>

          <div className="sm:col-span-2 rounded-2xl border bg-background/50 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Bio
            </dt>
            <dd className="mt-1 text-sm sm:text-base text-foreground/90 whitespace-pre-line">
              {formData.bio || "No bio added yet."}
            </dd>
          </div>
        </dl>
      )}
    </div>
  );
}

export default ProfileDetails;
