import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useCreateLessonMutation } from "@/services/lessonApi";

const AddVideo = () => {
  const { id: courseId } = useParams();
  const navigate = useNavigate();
  const [createLesson, { isLoading }] = useCreateLessonMutation();

  const [videoData, setVideoData] = useState({
    title: "",
    videoUrl: "",
    content: "",
    order: 1,
    duration: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVideoData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...videoData,
        courseId: Number(courseId),
        order: Number(videoData.order) || 1,
        duration: Number(videoData.duration) || 0,
      };
      await createLesson(payload).unwrap();
      toast.success("Lesson added to course!");
      navigate(`/instructor/courses/${courseId}`);
    } catch (error) {
      toast.error(error?.data?.message || "Failed to add lesson");
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <Link
          to={`/instructor/courses/${courseId}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline mb-2"
        >
          <ArrowLeft className="size-3.5" />
          Back to Course Curriculum
        </Link>
        <h1 className="font-display font-extrabold text-2xl sm:text-3xl">
          Add Video Lesson
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Attach a video stream URL (MP4, YouTube, Vimeo) and optional notes.
        </p>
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
            placeholder="e.g. Module 1 — Setting Up Your Environment"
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
            placeholder="https://example.com/lesson.mp4"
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
              placeholder="e.g. 15"
              className="h-11 rounded-xl bg-background"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="content">Lesson Notes &amp; Summary (Optional)</Label>
          <Textarea
            id="content"
            name="content"
            value={videoData.content}
            onChange={handleChange}
            rows={5}
            placeholder="Key takeaways, links, or code snippets for learners..."
            className="rounded-xl bg-background"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(`/instructor/courses/${courseId}`)}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            <PlusCircle className="size-4" />
            {isLoading ? "Uploading..." : "Add Lesson"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddVideo;
