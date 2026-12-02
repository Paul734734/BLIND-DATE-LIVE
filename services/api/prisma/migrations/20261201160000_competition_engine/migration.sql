CREATE TYPE "CompetitionSeasonStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ACTIVE', 'COMPLETED', 'ARCHIVED');
CREATE TYPE "ChallengeType" AS ENUM ('INDIVIDUAL', 'DUO', 'AI_SURPRISE');
CREATE TYPE "ChallengeStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'CLOSED', 'CANCELLED');
CREATE TYPE "ChallengeParticipationStatus" AS ENUM ('REGISTERED', 'SUBMITTED', 'VALIDATED', 'REJECTED', 'VOIDED');
CREATE TYPE "CompetitionPointType" AS ENUM ('XP', 'PCH');
CREATE TYPE "CompetitionDivision" AS ENUM ('BRONZE', 'SILVER', 'GOLD');

CREATE TABLE "competition_seasons" (
  "id" UUID NOT NULL,
  "number" INTEGER NOT NULL,
  "name" VARCHAR(160) NOT NULL,
  "rules_version" VARCHAR(40) NOT NULL,
  "status" "CompetitionSeasonStatus" NOT NULL DEFAULT 'DRAFT',
  "starts_at" TIMESTAMPTZ(3) NOT NULL,
  "ends_at" TIMESTAMPTZ(3) NOT NULL,
  "published_at" TIMESTAMPTZ(3),
  "created_by_id" UUID NOT NULL,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "competition_seasons_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "competition_challenges" (
  "id" UUID NOT NULL,
  "season_id" UUID NOT NULL,
  "version" INTEGER NOT NULL,
  "title" VARCHAR(160) NOT NULL,
  "description" VARCHAR(2000),
  "type" "ChallengeType" NOT NULL,
  "is_main" BOOLEAN NOT NULL DEFAULT FALSE,
  "status" "ChallengeStatus" NOT NULL DEFAULT 'DRAFT',
  "opens_at" TIMESTAMPTZ(3) NOT NULL,
  "closes_at" TIMESTAMPTZ(3) NOT NULL,
  "rubric" JSONB NOT NULL,
  "published_at" TIMESTAMPTZ(3),
  "created_by_id" UUID NOT NULL,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "competition_challenges_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "challenge_participations" (
  "id" UUID NOT NULL,
  "challenge_id" UUID NOT NULL,
  "couple_id" UUID NOT NULL,
  "status" "ChallengeParticipationStatus" NOT NULL DEFAULT 'REGISTERED',
  "score_a" INTEGER,
  "score_b" INTEGER,
  "couple_score" INTEGER,
  "participation_valid" BOOLEAN NOT NULL DEFAULT FALSE,
  "objective_achieved" BOOLEAN NOT NULL DEFAULT FALSE,
  "victory" BOOLEAN NOT NULL DEFAULT FALSE,
  "submitted_at" TIMESTAMPTZ(3),
  "evaluated_at" TIMESTAMPTZ(3),
  "evaluated_by_id" UUID,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "challenge_participations_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "competition_point_entries" (
  "id" UUID NOT NULL,
  "season_id" UUID NOT NULL,
  "couple_id" UUID NOT NULL,
  "user_id" UUID,
  "challenge_id" UUID,
  "participation_id" UUID,
  "point_type" "CompetitionPointType" NOT NULL,
  "amount" INTEGER NOT NULL,
  "period_key" VARCHAR(20),
  "event_key" VARCHAR(180) NOT NULL,
  "reason" VARCHAR(180) NOT NULL,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "competition_point_entries_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "couples" ADD COLUMN "division" "CompetitionDivision" NOT NULL DEFAULT 'BRONZE';
ALTER TABLE "couples" ADD COLUMN "division_updated_at" TIMESTAMPTZ(3);

CREATE UNIQUE INDEX "competition_seasons_one_active_key" ON "competition_seasons"("status") WHERE "status" = 'ACTIVE';
CREATE UNIQUE INDEX "competition_seasons_number_key" ON "competition_seasons"("number");
CREATE INDEX "competition_seasons_status_starts_at_ends_at_idx" ON "competition_seasons"("status", "starts_at", "ends_at");
CREATE UNIQUE INDEX "competition_challenges_season_id_version_key" ON "competition_challenges"("season_id", "version");
CREATE INDEX "competition_challenges_season_id_status_opens_at_closes_at_idx" ON "competition_challenges"("season_id", "status", "opens_at", "closes_at");
CREATE UNIQUE INDEX "challenge_participations_challenge_id_couple_id_key" ON "challenge_participations"("challenge_id", "couple_id");
CREATE INDEX "challenge_participations_couple_id_status_evaluated_at_idx" ON "challenge_participations"("couple_id", "status", "evaluated_at");
CREATE UNIQUE INDEX "competition_point_entries_event_key_key" ON "competition_point_entries"("event_key");
CREATE INDEX "competition_point_entries_season_id_point_type_period_key_couple_id_idx" ON "competition_point_entries"("season_id", "point_type", "period_key", "couple_id");
CREATE INDEX "competition_point_entries_season_id_point_type_couple_id_idx" ON "competition_point_entries"("season_id", "point_type", "couple_id");
CREATE INDEX "competition_point_entries_user_id_point_type_created_at_idx" ON "competition_point_entries"("user_id", "point_type", "created_at");

ALTER TABLE "competition_challenges" ADD CONSTRAINT "competition_challenges_season_id_fkey" FOREIGN KEY ("season_id") REFERENCES "competition_seasons"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "challenge_participations" ADD CONSTRAINT "challenge_participations_challenge_id_fkey" FOREIGN KEY ("challenge_id") REFERENCES "competition_challenges"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "challenge_participations" ADD CONSTRAINT "challenge_participations_couple_id_fkey" FOREIGN KEY ("couple_id") REFERENCES "couples"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "competition_point_entries" ADD CONSTRAINT "competition_point_entries_season_id_fkey" FOREIGN KEY ("season_id") REFERENCES "competition_seasons"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "competition_point_entries" ADD CONSTRAINT "competition_point_entries_couple_id_fkey" FOREIGN KEY ("couple_id") REFERENCES "couples"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "competition_point_entries" ADD CONSTRAINT "competition_point_entries_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "competition_point_entries" ADD CONSTRAINT "competition_point_entries_challenge_id_fkey" FOREIGN KEY ("challenge_id") REFERENCES "competition_challenges"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "competition_point_entries" ADD CONSTRAINT "competition_point_entries_participation_id_fkey" FOREIGN KEY ("participation_id") REFERENCES "challenge_participations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
