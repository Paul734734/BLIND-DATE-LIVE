CREATE TYPE "MatchingScoringStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');
CREATE TYPE "MatchProposalStatus" AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED');
CREATE TYPE "CoupleStatus" AS ENUM ('ACTIVE', 'DISSOLVED');

CREATE TABLE "matching_scoring_versions" (
  "id" UUID NOT NULL,
  "version" INTEGER NOT NULL,
  "category_weights" JSONB NOT NULL,
  "threshold" INTEGER NOT NULL DEFAULT 90,
  "status" "MatchingScoringStatus" NOT NULL DEFAULT 'DRAFT',
  "created_by_id" UUID NOT NULL,
  "published_at" TIMESTAMPTZ(3),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "matching_scoring_versions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "match_proposals" (
  "id" UUID NOT NULL,
  "pair_key" VARCHAR(80) NOT NULL,
  "user_a_id" UUID NOT NULL,
  "user_b_id" UUID NOT NULL,
  "score" INTEGER NOT NULL,
  "scoring_version_id" UUID NOT NULL,
  "questionnaire_version_id" UUID NOT NULL,
  "status" "MatchProposalStatus" NOT NULL DEFAULT 'PENDING',
  "accepted_at_a" TIMESTAMPTZ(3),
  "accepted_at_b" TIMESTAMPTZ(3),
  "rejected_by_id" UUID,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "match_proposals_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "matching_reservations" (
  "id" UUID NOT NULL,
  "user_id" UUID NOT NULL,
  "proposal_id" UUID NOT NULL,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "matching_reservations_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "couples" (
  "id" UUID NOT NULL,
  "proposal_id" UUID NOT NULL,
  "user_a_id" UUID NOT NULL,
  "user_b_id" UUID NOT NULL,
  "status" "CoupleStatus" NOT NULL DEFAULT 'ACTIVE',
  "formed_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "dissolved_at" TIMESTAMPTZ(3),
  CONSTRAINT "couples_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "matching_scoring_versions_version_key" ON "matching_scoring_versions"("version");
CREATE INDEX "matching_scoring_versions_status_published_at_idx" ON "matching_scoring_versions"("status", "published_at");
CREATE UNIQUE INDEX "matching_scoring_versions_single_published_key" ON "matching_scoring_versions"("status") WHERE "status" = 'PUBLISHED';
CREATE UNIQUE INDEX "match_proposals_pair_key_scoring_version_id_key" ON "match_proposals"("pair_key", "scoring_version_id");
CREATE INDEX "match_proposals_user_a_id_status_created_at_idx" ON "match_proposals"("user_a_id", "status", "created_at");
CREATE INDEX "match_proposals_user_b_id_status_created_at_idx" ON "match_proposals"("user_b_id", "status", "created_at");
CREATE UNIQUE INDEX "matching_reservations_user_id_key" ON "matching_reservations"("user_id");
CREATE UNIQUE INDEX "matching_reservations_proposal_id_user_id_key" ON "matching_reservations"("proposal_id", "user_id");
CREATE UNIQUE INDEX "couples_proposal_id_key" ON "couples"("proposal_id");
CREATE INDEX "couples_user_a_id_status_idx" ON "couples"("user_a_id", "status");
CREATE INDEX "couples_user_b_id_status_idx" ON "couples"("user_b_id", "status");

ALTER TABLE "match_proposals" ADD CONSTRAINT "match_proposals_user_a_id_fkey" FOREIGN KEY ("user_a_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "match_proposals" ADD CONSTRAINT "match_proposals_user_b_id_fkey" FOREIGN KEY ("user_b_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "match_proposals" ADD CONSTRAINT "match_proposals_scoring_version_id_fkey" FOREIGN KEY ("scoring_version_id") REFERENCES "matching_scoring_versions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "match_proposals" ADD CONSTRAINT "match_proposals_questionnaire_version_id_fkey" FOREIGN KEY ("questionnaire_version_id") REFERENCES "questionnaire_versions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "matching_reservations" ADD CONSTRAINT "matching_reservations_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "matching_reservations" ADD CONSTRAINT "matching_reservations_proposal_id_fkey" FOREIGN KEY ("proposal_id") REFERENCES "match_proposals"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "couples" ADD CONSTRAINT "couples_proposal_id_fkey" FOREIGN KEY ("proposal_id") REFERENCES "match_proposals"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "couples" ADD CONSTRAINT "couples_user_a_id_fkey" FOREIGN KEY ("user_a_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "couples" ADD CONSTRAINT "couples_user_b_id_fkey" FOREIGN KEY ("user_b_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
