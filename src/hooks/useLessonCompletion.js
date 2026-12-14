import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import {
  useGetCourseProgressQuery,
  useMarkLessonCompletedMutation,
} from "@/services/progressApi";

export const useLessonCompletion = (courseId, onSuccess) => {
  const {
    data: courseProgress,
    isSuccess: isProgressLoaded,
    isLoading: isProgressLoading,
  } = useGetCourseProgressQuery(courseId, { skip: !courseId });

  const completedLessonsIds = useMemo(
    () =>
      Array.isArray(courseProgress?.completedLessonIds)
        ? courseProgress.completedLessonIds
        : [],
    [courseProgress?.completedLessonIds]
  );

  const [markLessonCompleted, { isLoading }] = useMarkLessonCompletedMutation();
  const [completionStates, setCompletionStates] = useState({});
  const pendingCompletions = useRef(new Set());

  useEffect(() => {
    setCompletionStates({});
  }, [courseId]);

  useEffect(() => {
    if (!isProgressLoaded) return;
    const initialStates = completedLessonsIds.reduce((acc, lessonId) => {
      acc[lessonId] = { completed: true, pending: false, error: null };
      return acc;
    }, {});
    setCompletionStates((prev) => ({
      ...prev,
      ...initialStates,
    }));
  }, [isProgressLoaded, completedLessonsIds]);

  const markAsCompleted = useCallback(
    async (lessonId) => {
      if (!courseId || !lessonId) {
        return { success: false, reason: "invalid_ids" };
      }

      if (pendingCompletions.current.has(lessonId)) {
        return { success: false, reason: "already_pending" };
      }

      if (completionStates[lessonId]?.completed) {
        return { success: true, reason: "already_completed" };
      }

      try {
        pendingCompletions.current.add(lessonId);

        setCompletionStates((prev) => ({
          ...prev,
          [lessonId]: {
            completed: true,
            pending: true,
            error: null,
          },
        }));

        await markLessonCompleted({ courseId, lessonId }).unwrap();

        setCompletionStates((prev) => ({
          ...prev,
          [lessonId]: {
            completed: true,
            pending: false,
            error: null,
          },
        }));

        onSuccess?.(lessonId);
        return { success: true };
      } catch (error) {
        const message =
          error?.data?.message ||
          error?.message ||
          "Failed to mark lesson as completed";

        setCompletionStates((prev) => ({
          ...prev,
          [lessonId]: {
            completed: false,
            pending: false,
            error: message,
          },
        }));

        return { success: false, error: message };
      } finally {
        pendingCompletions.current.delete(lessonId);
      }
    },
    [courseId, markLessonCompleted, completionStates, onSuccess]
  );

  const getCompletionState = useCallback(
    (lessonId) =>
      completionStates[lessonId] || {
        completed: false,
        pending: false,
        error: null,
      },
    [completionStates]
  );

  const retryCompletion = useCallback(
    (lessonId) => {
      setCompletionStates((prev) => {
        const next = { ...prev };
        if (next[lessonId]?.error) {
          next[lessonId] = { ...next[lessonId], error: null };
        }
        return next;
      });
      return markAsCompleted(lessonId);
    },
    [markAsCompleted]
  );

  return {
    markAsCompleted,
    getCompletionState,
    retryCompletion,
    isMarking: isLoading,
    completedLessons: completedLessonsIds,
    courseProgress,
    isProgressLoading,
  };
};
