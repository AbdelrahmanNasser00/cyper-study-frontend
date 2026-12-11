import {
  AVATAR_FALLBACK_IMAGE,
  CATEGORIES,
  COURSE_FALLBACK_IMAGE,
} from "./constants";

export function getInstructorName(
  instructor,
  fallback = "Cyber Study Instructor"
) {
  if (!instructor) return fallback;
  if (typeof instructor === "string") {
    return instructor.trim() || fallback;
  }
  if (typeof instructor === "object") {
    const full = [instructor.firstname, instructor.lastname]
      .filter(Boolean)
      .join(" ")
      .trim();
    if (full) return full;
    if (typeof instructor.name === "string" && instructor.name.trim()) {
      return instructor.name.trim();
    }
  }
  return fallback;
}

export function getUserInitials(user, fallback = "CS") {
  if (!user) return fallback;
  if (typeof user === "string") {
    const parts = user.trim().split(/\s+/);
    const initials = parts
      .slice(0, 2)
      .map((p) => p[0])
      .join("")
      .toUpperCase();
    return initials || fallback;
  }
  const first = user.firstname?.[0] || user.name?.[0] || "";
  const last = user.lastname?.[0] || "";
  const combined = `${first}${last}`.toUpperCase();
  return combined || fallback;
}

export function getCategoryLabel(category, categoryId) {
  if (category && typeof category === "string") return category;
  if (category && typeof category === "object") {
    return category.name || category.title || "General";
  }
  if (categoryId != null) {
    const found = CATEGORIES.find((c) => Number(c.id) === Number(categoryId));
    if (found) return found.title;
  }
  return "";
}

export function getCourseRating(course) {
  const raw = course?.averageRating ?? course?.rating ?? 0;
  const parsed = parseFloat(raw);
  return Number.isFinite(parsed) ? Math.min(5, Math.max(0, parsed)) : 0;
}

export function getCourseRatingCount(course) {
  const raw =
    course?.ratingCount ?? course?.totalRatings ?? course?.reviewsCount ?? 0;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export function getCourseStudentsCount(course) {
  const raw =
    course?.studentsCount ??
    course?.totalStudents ??
    course?.enrolledStudents ??
    course?.students ??
    0;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export function getNumericPrice(price) {
  const parsed = parseFloat(price);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export function formatPrice(price) {
  const num = getNumericPrice(price);
  return num === 0 ? "Free" : `$${num.toFixed(2)}`;
}

export function formatDurationMinutes(duration) {
  const mins = Number(duration);
  if (!Number.isFinite(mins) || mins <= 0) return null;
  if (mins < 60) return `${Math.round(mins)}m`;
  const hours = Math.floor(mins / 60);
  const rem = Math.round(mins % 60);
  return rem > 0 ? `${hours}h ${rem}m` : `${hours}h`;
}

export function formatPlayerSeconds(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(
      2,
      "0"
    )}`;
  }
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function handleCourseImageError(e) {
  if (e.currentTarget.src && !e.currentTarget.src.endsWith(COURSE_FALLBACK_IMAGE)) {
    e.currentTarget.src = COURSE_FALLBACK_IMAGE;
  }
}

export function handleAvatarImageError(e) {
  if (e.currentTarget.src && !e.currentTarget.src.endsWith(AVATAR_FALLBACK_IMAGE)) {
    e.currentTarget.src = AVATAR_FALLBACK_IMAGE;
  }
}
