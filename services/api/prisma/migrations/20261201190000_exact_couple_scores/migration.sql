ALTER TABLE "challenge_participations"
ALTER COLUMN "couple_score" TYPE DOUBLE PRECISION
USING "couple_score"::DOUBLE PRECISION;
