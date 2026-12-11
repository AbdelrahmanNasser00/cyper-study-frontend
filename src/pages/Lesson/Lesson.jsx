import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import { ArrowLeft, Award, Lock, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/common/loadingSpinner";
import LessonList from "./Components/LessonList";
import VideoPlayer from "./Components/VideoPlayer";
import {
  useGetCourseByIdQuery,
  useGetStudentEnrolledCourseByIdQuery,
} from "@/services/coursesApi";
import { useGetLessonsByCourseQuery } from "@/services/lessonApi";
import {
  useGenerateCertificateMutation,
  useGetMyCertificatesQuery,
} from "@/services/certificateApi";
import { useLessonCompletion } from "@/hooks/useLessonCompletion";
import { selectIsInstructor, selectIsStudent } from "@/store/Slices/authSlice";

const Lesson = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const requestedLessonId = searchParams.get("lesson");

  const isStudent = useSelector(selectIsStudent);
  const isInstructor = useSelector(selectIsInstructor);

  const [activeLesson, setActiveLesson] = useState(null);

  const {
    data: courseData,
    isLoading: courseLoading,
    isError: courseError,
    refetch: refetchCourse,
  } = useGetCourseByIdQuery(id, { skip: !id });

  const { data: enrollmentData, isLoading: enrollmentLoading } =
    useGetStudentEnrolledCourseByIdQuery(id, {
      skip: !isStudent || !id,
    });

  const {
    data: lessonsData = [],
    isLoading: lessonsLoading,
    isError: lessonsError,
    refetch: refetchLessons,
  } = useGetLessonsByCourseQuery(id, { skip: !id });

  const {
    markAsCompleted,
    getCompletionState,
    retryCompletion,
    completedLessons,
    courseProgress,
  } = useLessonCompletion(id);

  const { data: myCertificates = [] } = useGetMyCertificatesQuery(undefined, {
    skip: !isStudent,
  });
  const [generateCertificate, { isLoading: isGeneratingCert }] =
    useGenerateCertificateMutation();

  const sortedLessons = useMemo(() => {
    const arr = Array.isArray(lessonsData) ? [...lessonsData] : [];
    return arr.sort((a, b) => {
      const orderDiff = (Number(a.order) || 0) - (Number(b.order) || 0);
      if (orderDiff !== 0) return orderDiff;
      return String(a.id).localeCompare(String(b.id));
    });
  }, [lessonsData]);

  const enhancedLessons = useMemo(() => {
    return sortedLessons.map((lesson, index) => {
      const completionState = getCompletionState(lesson.id);
      const prevLesson = index > 0 ? sortedLessons[index - 1] : null;
      const isPrevCompleted = prevLesson
        ? getCompletionState(prevLesson.id)?.completed
        : true;

      return {
        ...lesson,
        completed: completionState.completed,
        locked: !isInstructor && index > 0 && !isPrevCompleted,
      };
    });
  }, [sortedLessons, getCompletionState, isInstructor]);

  useEffect(() => {
    if (!enhancedLessons.length) return;

    if (activeLesson && enhancedLessons.some((l) => l.id === activeLesson)) {
      return;
    }

    if (requestedLessonId) {
      const target = enhancedLessons.find(
        (l) => String(l.id) === String(requestedLessonId)
      );
      if (target && !target.locked) {
        setActiveLesson(target.id);
        return;
      }
    }

    const firstUnlockedIncomplete = enhancedLessons.find(
      (l) => !l.completed && !l.locked
    );
    setActiveLesson(
      firstUnlockedIncomplete
        ? firstUnlockedIncomplete.id
        : enhancedLessons[0].id
    );
  }, [enhancedLessons, activeLesson, requestedLessonId, completedLessons]);

  const handleLessonClick = (lessonId, locked) => {
    if (locked) {
      toast.info("Complete the previous lesson to unlock this one.");
      return;
    }
    setActiveLesson(lessonId);
  };

  const handleNavigate = (direction) => {
    const currentIndex = enhancedLessons.findIndex(
      (l) => l.id === activeLesson
    );
    if (currentIndex === -1) return;

    if (direction === "previous" && currentIndex > 0) {
      const prev = enhancedLessons[currentIndex - 1];
      if (!prev.locked) setActiveLesson(prev.id);
    } else if (
      direction === "next" &&
      currentIndex < enhancedLessons.length - 1
    ) {
      const next = enhancedLessons[currentIndex + 1];
      if (!next.locked) {
        setActiveLesson(next.id);
      } else {
        toast.info("Complete the current lesson first to unlock the next one.");
      }
    }
  };

  const currentLesson = enhancedLessons.find(
    (lesson) => lesson.id === activeLesson
  );

  const completedCount = enhancedLessons.filter((l) => l.completed).length;
  const computedPercentage =
    enhancedLessons.length > 0
      ? Math.round((completedCount / enhancedLessons.length) * 100)
      : Number(courseProgress?.progressPercentage) || 0;

  const progressSummary = {
    ...courseProgress,
    progressPercentage: Math.max(
      computedPercentage,
      Number(courseProgress?.progressPercentage) || 0
    ),
    completedLessons: completedCount,
    totalLessons: enhancedLessons.length,
  };

  const existingCertificate = Array.isArray(myCertificates)
    ? myCertificates.find(
        (c) =>
          String(c.courseId ?? c.Course?.id) === String(id) ||
          c.Course?.title === courseData?.title
      )
    : null;

  const handleClaimCertificate = async () => {
    if (existingCertificate?.id) {
      navigate(`/student/certificate/${existingCertificate.id}`);
      return;
    }
    try {
      const res = await generateCertificate({
        courseId: Number(id) || id,
      }).unwrap();
      const certId = res?.id || res?.certificate?.id;
      toast.success("Congratulations! Your certificate is ready.");
      if (certId) {
        navigate(`/student/certificate/${certId}`);
      } else {
        navigate("/student/dashboard");
      }
    } catch (err) {
      toast.error(
        err?.data?.message ||
          "Certificate is available from your Student Dashboard."
      );
      navigate("/student/dashboard");
    }
  };

  if (courseLoading || lessonsLoading || enrollmentLoading) {
    return <LoadingSpinner fullScreen label="Preparing classroom..." />;
  }

  if (courseError || lessonsError || !courseData) {
    return (
      <div className="min-h-[70dvh] flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-3xl border bg-card p-10 text-center">
          <h2 className="font-display font-bold text-2xl mb-2">
            Unable to Load Classroom
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            We couldn&apos;t load the lessons for this course right now.
          </p>
          <div className="flex justify-center gap-3">
            <Button
              variant="outline"
              onClick={() => {
                refetchCourse();
                refetchLessons();
              }}
            >
              <RefreshCw className="size-4" />
              Retry
            </Button>
            <Button asChild>
              <Link to={`/courses/${id}`}>Back to Course</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (isStudent && enrollmentData && !enrollmentData.isEnrolled) {
    return (
      <div className="min-h-[70dvh] flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-3xl border bg-card p-10 text-center">
          <div className="size-12 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center mx-auto mb-4">
            <Lock className="size-6" />
          </div>
          <h2 className="font-display font-bold text-2xl mb-2">
            Enrollment Required
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            Please enroll in <strong>{courseData.title}</strong> to access its
            video lessons and course materials.
          </p>
          <Button asChild className="w-full">
            <Link to={`/courses/${id}`}>Go to Course Page</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6 md:py-10 bg-background">
      <div className="container space-y-6">
        {/* Top Classroom Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b">
          <div className="space-y-1 min-w-0">
            <Link
              to={`/courses/${id}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
            >
              <ArrowLeft className="size-3.5" />
              Back to Course Overview
            </Link>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl truncate">
              {courseData.title}
            </h1>
          </div>

          {isStudent &&
            enhancedLessons.length > 0 &&
            progressSummary.progressPercentage >= 100 && (
              <Button
                onClick={handleClaimCertificate}
                disabled={isGeneratingCert}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold shrink-0"
              >
                <Award className="size-4" />
                {existingCertificate
                  ? "View Certificate"
                  : isGeneratingCert
                  ? "Issuing Certificate..."
                  : "Claim Certificate"}
              </Button>
            )}
        </div>

        {/* Player + Curriculum Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <VideoPlayer
              currentLesson={currentLesson}
              activeLesson={activeLesson}
              lessons={enhancedLessons}
              onNavigate={handleNavigate}
              onMarkLessonCompleted={markAsCompleted}
              getCompletionState={getCompletionState}
            />
          </div>

          <div className="lg:col-span-4">
            <LessonList
              lessons={enhancedLessons}
              activeLesson={activeLesson}
              onLessonClick={handleLessonClick}
              progress={progressSummary}
              getCompletionState={getCompletionState}
              onRetryCompletion={retryCompletion}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lesson;
