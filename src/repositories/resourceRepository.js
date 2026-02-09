export const getAllResources = async (supabase) => {
  const { data, error } = await supabase
    .from("resources")
    .select("id,title,type,file_url");

  if (error) throw error;

  return data;
};