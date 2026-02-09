import { insertQuery, updateAnswer } from "../repositories/queryRepository.js";
import { getAllResources } from "../repositories/resourceRepository.js";
import { generateMockAnswer } from "../services/aiService.js";

export const askJijiUsecase = async ({ supabase, userId, query }) => {

  const savedQuery = await insertQuery(supabase, userId, query);

  const answer = await generateMockAnswer(query);

  await updateAnswer(supabase, savedQuery.id, answer);

  const resources = await getAllResources(supabase);

  return {
    queryId: savedQuery.id,
    answer,
    resources
  };
};