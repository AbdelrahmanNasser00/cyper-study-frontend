import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import LoadingSpinner from "@/components/common/loadingSpinner";
import {
  useGetLessonByIdQuery,
  useUpdateLessonMutation,
} from "@/services/lessonApi";

const EditVideo = () => {
  const { id, lessonId } = useParams();
  const navigate = useNavigate();
  const {
    data: lesson,
    isLoading,
    isError,
  } = useGetLessonByIdQuery(lessonId, { skip: !lessonId });
  const [updateLesson, { isLoading: isUpdating }] = useUpdateLessonMutation();

  const [videoData, setVideoData] = useState({
    title: "",
    videoUrl: "",
    content: "",
    order: 1,
    duration: "",
  });

  useEffect(() => {
    if (lesson) {
      setVideoData({
        title: lesson.title || "",
        videoUrl: lesson.videoUrl || "",
        content: lesson.content || "",
        order: lesson.order ?? 1,
        duration: lesson.duration ?? "",
      });
    }
  }, [lesson]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVideoData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateLesson({
        lessonId,
        ...videoData,
        order: Number(videoData.order) || 1,
        duration: Number(videoData.duration) || 0,
      }).unwrap();
      toast.success("Lesson updated successfully");
      navigate(`/instructor/courses/${id}`);
    } catch (error) {
      toast.error(error?.data?.message || "Failed to update lesson");
    }
  };

  if (isLoading) return <LoadingSpinner label="Loading lesson details..." />;

  if (isError || !lesson) {
    return (
      <div className="rounded-3xl border bg-card p-10 text-center max-w-lg">
        <h2 className="font-display font-bold text-xl mb-2">
          Lesson Not Found
        </h2>
        <p className="text-sm text-muted-foreground mb-5">
          We couldn&apos;t load this lesson for editing.
        </p>
        <Button asChild variant="outline">
          <Link to={`/instructor/courses/${id}`}>Back to Course</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <Link
          to={`/instructor/courses/${id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mb-2"
        >
          <ArrowLeft className="size-3.5" />
          Back to Course Curriculum
        </Link>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
          Edit Lesson
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs space-y-5"
      >
        <div className="space-y-2">
          <Label htmlFor="title">Lesson Title</Label>
          <Input
            id="title"
            type="text"
            name="title"
            value={videoData.title}
            onChange={handleChange}
            className="h-11 rounded-xl bg-background"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="videoUrl">Video URL</Label>
          <Input
            id="videoUrl"
            type="url"
            name="videoUrl"
            value={videoData.videoUrl}
            onChange={handleChange}
            className="h-11 rounded-xl bg-background"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label htmlFor="order">Sequence Order</Label>
            <Input
              id="order"
              type="number"
              name="order"
              min="1"
              value={videoData.order}
              onChange={handleChange}
              className="h-11 rounded-xl bg-background"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Duration (minutes)</Label>
            <Input
              id="duration"
              type="number"
              name="duration"
              min="1"
              value={videoData.duration}
              onChange={handleChange}
              className="h-11 rounded-xl bg-background"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="content">Lesson Notes &amp; Summary</Label>
          <Textarea
            id="content"
            name="content"
            value={videoData.content}
            onChange={handleChange}
            rows={5}
            className="rounded-xl bg-background"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(`/instructor/courses/${id}`)}
            disabled={isUpdating}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isUpdating}>
            <Save className="size-4" />
            {isUpdating ? "Saving..." : "Update Lesson"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditVideo;
