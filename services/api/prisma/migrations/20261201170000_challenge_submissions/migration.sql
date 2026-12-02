CREATE TABLE "challenge_submissions" (
  "id" UUID NOT NULL,
  "participation_id" UUID NOT NULL,
  "user_id" UUID NOT NULL,
  "response" JSONB NOT NULL,
  "submitted_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "challenge_submissions_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "challenge_submissions_participation_id_user_id_key"
ON "challenge_submissions"("participation_id", "user_id");
CREATE INDEX "challenge_submissions_user_id_submitted_at_idx"
ON "challenge_submissions"("user_id", "submitted_at");

ALTER TABLE "challenge_submissions"
ADD CONSTRAINT "challenge_submissions_participation_id_fkey"
FOREIGN KEY ("participation_id") REFERENCES "challenge_participations"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "challenge_submissions"
ADD CONSTRAINT "challenge_submissions_user_id_fkey"
FOREIGN KEY ("user_id") REFERENCES "users"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;
