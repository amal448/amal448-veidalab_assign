import { supabase } from "../config/supabaseClient.js";

export const getUserFromToken = async (token) => {
  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data?.user) {
    return null;
  }

  return data.user;
};