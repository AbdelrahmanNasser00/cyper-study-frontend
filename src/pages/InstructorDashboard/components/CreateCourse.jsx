import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useCreateCourseMutation } from "@/services/coursesApi";
import { CATEGORIES, COURSE_LEVELS } from "@/utils/constants";

const CreateCourse = () => {
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    level: "",
    categoryId: "",
    thumbnail: "",
    description: "",
    duration: "",
    isPublished: false,
  });

  const [createCourse, { isLoading }] = useCreateCourseMutation();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.level || !formData.categoryId) {
      toast.error("Please select both a course level and category");
      return;
    }

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        duration: Number(formData.duration) || 0,
        categoryId: Number(formData.categoryId),
      };
      await createCourse(payload).unwrap();
      toast.success("Course created successfully!");
      navigate("/instructor/courses");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to create course");
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <Link
          to="/instructor/courses"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mb-2"
        >
          <ArrowLeft className="size-3.5" />
          Back to My Courses
        </Link>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
          Create New Course
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Set up your course metadata and pricing. You can upload video lessons
          right after creation.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="title">Course Title</Label>
            <Input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Modern React & TypeScript Architecture"
              className="h-11 rounded-xl bg-background"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">Price (USD $)</Label>
            <Input
              id="price"
              type="number"
              name="price"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
              placeholder="49.99 (or 0 for Free)"
              className="h-11 rounded-xl bg-background"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="level">Experience Level</Label>
            <select
              id="level"
              name="level"
              value={formData.level}
              onChange={handleChange}
              required
              className="w-full h-11 rounded-xl border border-border bg-background px-3 text-sm capitalize outline-none focus:ring-2 focus:ring-ring/40"
            >
              <option value="">Select Level</option>
              {COURSE_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="categoryId">Category</Label>
            <select
              id="categoryId"
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              required
              className="w-full h-11 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring/40"
            >
              <option value="">Select Category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="thumbnail">Cover Thumbnail URL</Label>
            <Input
              id="thumbnail"
              type="text"
              name="thumbnail"
              value={formData.thumbnail}
              onChange={handleChange}
              placeholder="https://example.com/course-cover.jpg"
              className="h-11 rounded-xl bg-background"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Estimated Total Duration (minutes)</Label>
            <Input
              id="duration"
              type="number"
              name="duration"
              min="0"
              value={formData.duration}
              onChange={handleChange}
              placeholder="e.g. 180"
              className="h-11 rounded-xl bg-background"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Course Description</Label>
          <Textarea
            id="description"
            name="description"
            rows={5}
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe what learners will build, prerequisites, and key takeaways..."
            className="rounded-xl bg-background"
            required
          />
        </div>

        <label
          htmlFor="publishCourse"
          className="flex items-center gap-3 p-4 rounded-2xl border bg-background/50 cursor-pointer select-none"
        >
          <input
            id="publishCourse"
            name="isPublished"
            type="checkbox"
            checked={formData.isPublished}
            onChange={handleChange}
            className="size-4 accent-primary rounded"
          />
          <div>
            <p className="text-sm font-semibold">Publish course immediately</p>
            <p className="text-xs text-muted-foreground">
              Uncheck to save as a private draft while you upload lessons.
            </p>
          </div>
        </label>

        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/instructor/courses")}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            <PlusCircle className="size-4" />
            {isLoading ? "Creating..." : "Create Course"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateCourse;
