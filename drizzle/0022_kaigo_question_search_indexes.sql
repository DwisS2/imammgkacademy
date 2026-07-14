CREATE EXTENSION IF NOT EXISTS "pg_trgm";

CREATE INDEX IF NOT EXISTS "questions_prompt_html_trgm_idx"
  ON "questions" USING gin ("prompt_html" gin_trgm_ops);

CREATE INDEX IF NOT EXISTS "questions_explanation_html_trgm_idx"
  ON "questions" USING gin ("explanation_html" gin_trgm_ops);

CREATE INDEX IF NOT EXISTS "questions_choices_trgm_idx"
  ON "questions" USING gin (("choices"::text) gin_trgm_ops);

CREATE INDEX IF NOT EXISTS "questions_verified_year_number_idx"
  ON "questions" ("is_verified", "year" DESC, "number" ASC);
