CREATE TYPE "QuestionnaireStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');

CREATE TABLE "questionnaire_versions" (
  "id" UUID NOT NULL,
  "version" INTEGER NOT NULL,
  "title" VARCHAR(160) NOT NULL,
  "description" VARCHAR(500),
  "definition" JSONB NOT NULL,
  "status" "QuestionnaireStatus" NOT NULL DEFAULT 'DRAFT',
  "created_by_id" UUID NOT NULL,
  "published_at" TIMESTAMPTZ(3),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "questionnaire_versions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "questionnaire_submissions" (
  "id" UUID NOT NULL,
  "user_id" UUID NOT NULL,
  "questionnaire_version_id" UUID NOT NULL,
  "answers" JSONB NOT NULL,
  "completed_at" TIMESTAMPTZ(3),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "questionnaire_submissions_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "questionnaire_versions_version_key" ON "questionnaire_versions"("version");
CREATE INDEX "questionnaire_versions_status_published_at_idx" ON "questionnaire_versions"("status", "published_at");
CREATE UNIQUE INDEX "questionnaire_submissions_user_id_questionnaire_version_id_key" ON "questionnaire_submissions"("user_id", "questionnaire_version_id");
CREATE INDEX "questionnaire_submissions_questionnaire_version_id_completed_at_idx" ON "questionnaire_submissions"("questionnaire_version_id", "completed_at");

ALTER TABLE "questionnaire_submissions"
  ADD CONSTRAINT "questionnaire_submissions_user_id_fkey"
  FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "questionnaire_submissions"
  ADD CONSTRAINT "questionnaire_submissions_questionnaire_version_id_fkey"
  FOREIGN KEY ("questionnaire_version_id") REFERENCES "questionnaire_versions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE UNIQUE INDEX "questionnaire_versions_single_published_key" ON "questionnaire_versions"("status") WHERE "status" = 'PUBLISHED';
