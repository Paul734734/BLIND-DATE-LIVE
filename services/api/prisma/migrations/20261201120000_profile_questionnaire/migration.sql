CREATE TABLE "profile_details" (
  "user_id" UUID NOT NULL,
  "bio" VARCHAR(500),
  "interests" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "profile_details_pkey" PRIMARY KEY ("user_id"),
  CONSTRAINT "profile_details_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "matching_preferences" (
  "user_id" UUID NOT NULL,
  "preferences" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "exclusions" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "expectations" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "matching_preferences_pkey" PRIMARY KEY ("user_id"),
  CONSTRAINT "matching_preferences_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TYPE "QuestionnaireStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');

CREATE TABLE "questionnaire_versions" (
  "version" VARCHAR(32) NOT NULL,
  "status" "QuestionnaireStatus" NOT NULL DEFAULT 'DRAFT',
  "categories" JSONB NOT NULL,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "published_at" TIMESTAMPTZ(3),
  CONSTRAINT "questionnaire_versions_pkey" PRIMARY KEY ("version")
);

CREATE TABLE "questionnaire_responses" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "user_id" UUID NOT NULL,
  "version" VARCHAR(32) NOT NULL,
  "answers" JSONB NOT NULL,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "questionnaire_responses_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "questionnaire_responses_user_id_version_key" UNIQUE ("user_id", "version"),
  CONSTRAINT "questionnaire_responses_user_id_fkey"
    FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "questionnaire_responses_version_fkey"
    FOREIGN KEY ("version") REFERENCES "questionnaire_versions"("version") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE INDEX "questionnaire_responses_version_updated_at_idx"
  ON "questionnaire_responses"("version", "updated_at");

INSERT INTO "questionnaire_versions" ("version", "status", "categories")
VALUES (
  'draft-1',
  'DRAFT',
  '[
    {"key":"personality","label":"Personnalité"},
    {"key":"values","label":"Valeurs"},
    {"key":"interests","label":"Intérêts"},
    {"key":"habits","label":"Habitudes"},
    {"key":"communication","label":"Communication"},
    {"key":"relationshipExpectations","label":"Attentes relationnelles"},
    {"key":"projects","label":"Projets"},
    {"key":"preferences","label":"Préférences"}
  ]'::jsonb
);
