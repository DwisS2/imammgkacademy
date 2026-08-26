UPDATE "ai_provider_configs"
SET "model" = 'gemini/gemini-3.6-flash', "updated_at" = now()
WHERE "enabled" = true;
--> statement-breakpoint
UPDATE "ai_feature_configs" AS feature
SET "model_override" = 'gemini/gemini-3.6-flash', "updated_at" = now()
FROM "ai_provider_configs" AS provider
WHERE feature."provider_config_id" = provider."id"
  AND feature."enabled" = true
  AND provider."enabled" = true;
