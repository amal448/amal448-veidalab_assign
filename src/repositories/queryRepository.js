export const insertQuery = async (supabase, userId, queryText) => {
  const { data, error } = await supabase
    .from("queries")
    .insert({
      user_id: userId,
      query_text: queryText
    })
    .select()
    .single();

  if (error) throw error;

  return data;
};

export const updateAnswer = async (supabase, queryId, answerText) => {
  const { error } = await supabase
    .from("queries")
    .update({
      answer_text: answerText
    })
    .eq("id", queryId);

  if (error) throw error;
};