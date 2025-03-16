import { useState } from "react";
import { Question, QuestionStatus } from "@/queries/generated/graphql";
import { Button } from "@setia/ui";
import { CheckIcon, Square2StackIcon } from "@heroicons/react/24/outline";
import { useCreateAnswer } from "@/hooks/store/useCreateAnswer";

interface QuestionItemProps {
  question: Question;
  onAnswerSubmitted?: () => void;
}

export const QuestionItem = ({
  question,
  onAnswerSubmitted,
}: QuestionItemProps) => {
  const [answerText, setAnswerText] = useState("");
  const { createAnswer, loading: submitting } = useCreateAnswer();

  const handleSubmitAnswer = async () => {
    if (!answerText.trim()) return;

    await createAnswer({
      variables: {
        input: {
          questionID: question.id,
          answerText: answerText.trim(),
        },
      },
      onCompleted: () => {
        setAnswerText("");
        if (onAnswerSubmitted) {
          onAnswerSubmitted();
        }
      },
    });
  };

  const getStatusBadge = (status: QuestionStatus) => {
    const baseClasses = "px-2 py-1 text-xs font-medium rounded-md";

    switch (status) {
      case QuestionStatus.Pending:
        return (
          <span className={`${baseClasses} bg-red-100 text-red-700`}>
            Pending
          </span>
        );
      case QuestionStatus.Answered:
        return (
          <span className={`${baseClasses} bg-green-100 text-green-800`}>
            Answered
          </span>
        );
      case QuestionStatus.Expired:
        return (
          <span className={`${baseClasses} bg-gray-100 text-gray-800`}>
            Expired
          </span>
        );
      case QuestionStatus.Rejected:
        return (
          <span className={`${baseClasses} bg-red-100 text-red-800`}>
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="border border-neutral-200 rounded-lg p-4 shadow-sm">
      <div className="flex justify-between items-start mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {getStatusBadge(question.status)}
            <span className="text-sm text-neutral-500">
              {formatDate(question.createdAt)}
            </span>
          </div>
          <p className="mt-3 text-sm text-neutral-500">{question.userEmail}</p>
          <h3 className="font-medium text-lg">{question.questionText}</h3>
        </div>
      </div>

      <div className="mt-4">
        {question.status === "ANSWERED" && question.answer ? (
          <div className="bg-neutral-50 p-3 rounded-md">
            <div className="flex justify-between items-center mb-0">
              <h4 className="font-medium text-sm text-neutral-500">
                Your Answer
              </h4>
              <span className="text-xs">
                {formatDate(question.answer.createdAt)}
              </span>
            </div>
            <p className="text-neutral-700">{question.answer.answerText}</p>
          </div>
        ) : (
          <div className="mt-4">
            <label
              htmlFor={`answer-${question.id}`}
              className="block text-sm font-medium text-neutral-700 mb-1"
            >
              Your Answer
            </label>
            <textarea
              id={`answer-${question.id}`}
              rows={3}
              className="w-full border border-neutral-300 rounded-md p-2 text-sm"
              placeholder="Type your answer here..."
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
            />
            <div className="flex justify-end mt-2">
              <Button
                size="sm"
                variant="primary"
                onClick={handleSubmitAnswer}
                disabled={submitting || !answerText.trim()}
              >
                {submitting ? (
                  "Submitting..."
                ) : (
                  <>
                    <CheckIcon className="h-4 w-4 mr-1" />
                    Submit Answer
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
