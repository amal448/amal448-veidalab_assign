import { askJijiUsecase } from "../usecases/askJijiUsecase.js";
import { getUserFromToken } from "../services/authService.js";
import { createClient } from "@supabase/supabase-js";

export const askJijiController = async (req, res) => {
  try {
    const { query } = req.body;

    if (!query || query.trim() === "") {
      return res.status(400).json({ error: "query is required" });
    }

    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ error: "Authorization header missing" });
    }

    const token = authHeader.replace("Bearer ", "");

    const user = await getUserFromToken(token);

    if (!user) {
      return res.status(401).json({ error: "Invalid token" });
    }

const supabaseAuthed = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY,
  {
    global: {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  }
);

const result = await askJijiUsecase({
  supabase: supabaseAuthed,
  userId: user.id,
  query
});

    return res.json({
      query_id: result.queryId,
      answer: result.answer,
      resources: result.resources
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
};