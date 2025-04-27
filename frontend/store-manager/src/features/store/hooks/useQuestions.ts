import {
  Question,
  useGetQuestionsLazyQuery,
} from "@/queries/generated/graphql";
import { useAuthState } from "@/state";
import { atom, useAtom } from "jotai";

// questions atom
export const questionsAtom = atom<Question[]>([]);

export const useQuestions = () => {
  const { isAuthenticated } = useAuthState();
  const [_getQuestions, { data, loading, error }] = useGetQuestionsLazyQuery({
    fetchPolicy: "network-only",
  });
  const [questions, setQuestions] = useAtom(questionsAtom);

  const getQuestions = async () => {
    if (!isAuthenticated) return;

    // get questions
    const { data } = await _getQuestions();

    // set questions
    // Force a new reference by creating a new array
    const newQuestions = Array.isArray(data?.creatorQuestions)
      ? data.creatorQuestions.map((question) => ({ ...question })) // Deep copy each question
      : [];

    setQuestions(newQuestions);
    return data?.creatorQuestions;
  };

  return {
    loading,
    error,
    getQuestions,
    questions,
  };
};
