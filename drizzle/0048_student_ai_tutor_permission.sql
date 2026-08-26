ALTER TABLE "users"
ADD COLUMN "student_permissions" jsonb DEFAULT '{"aiTutor":false}'::jsonb NOT NULL;
