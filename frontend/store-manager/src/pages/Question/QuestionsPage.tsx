import { useQuestions } from "@/hooks/store/useQuestions";
import { useEffect, useMemo } from "react";
import { QuestionItem } from "./QuestionItem";
import { QuestionStatus } from "@/queries/generated/graphql";
import { useAuthState } from "@/state";
import { useAtomValue } from "jotai";
import { questionsAtom } from "@/hooks/store/useQuestions";

export const QuestionsPage = () => {
  const { loading, error, getQuestions } = useQuestions();
  const questions = useAtomValue(questionsAtom);
  const { isAuthenticated } = useAuthState();

  useEffect(() => {
    if (isAuthenticated) {
      getQuestions();
    }
  }, [isAuthenticated]);

  const handleRefresh = () => {
    getQuestions();
  };

  // Sort questions by status (pending first) and then by date (newest first)
  const sortedQuestions = useMemo(() => {
    if (!questions) return [];
    return [...questions].sort((a, b) => {
      // First sort by status (PENDING first)
      //   if (
      //     a.status === QuestionStatus.Pending &&
      //     b.status !== QuestionStatus.Pending
      //   ) {
      //     return -1;
      //   }
      //   if (
      //     a.status !== QuestionStatus.Pending &&
      //     b.status === QuestionStatus.Pending
      //   ) {
      //     return 1;
      //   }

      // Then sort by date (newest first)
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [questions]);

  return (
    <div className="h-full w-full">
      {/** Header */}
      <div className="py-4 px-6 w-full border-b border-neutral-200 flex flex-row items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">My Questions</h2>
      </div>

      {/** Questions */}
      <div className="p-6 flex flex-col gap-6 max-w-[1000px]">
        {loading ? (
          <div>Loading...</div>
        ) : error ? (
          <div className="text-red-500">Error: {error.message}</div>
        ) : sortedQuestions.length === 0 ? (
          <div className="text-neutral-500">No questions yet</div>
        ) : (
          sortedQuestions.map((question) => (
            <QuestionItem
              key={question.id}
              question={{ ...question }}
              onAnswerSubmitted={handleRefresh}
            />
          ))
        )}
      </div>
    </div>
  );
};
