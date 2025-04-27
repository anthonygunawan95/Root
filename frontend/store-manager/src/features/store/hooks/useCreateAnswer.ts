import {
  CreateAnswerMutation,
  CreateAnswerMutationVariables,
} from "@/queries/generated/graphql";
import { useCreateAnswerMutation } from "@/queries/generated/graphql";

export const useCreateAnswer = () => {
  const [mutate, { loading, error }] = useCreateAnswerMutation();

  const createAnswer = (options: {
    variables: CreateAnswerMutationVariables;
    onCompleted?: () => void;
  }) => {
    return mutate({
      ...options,
    });
  };

  return {
    createAnswer,
    loading,
    error,
  };
};
