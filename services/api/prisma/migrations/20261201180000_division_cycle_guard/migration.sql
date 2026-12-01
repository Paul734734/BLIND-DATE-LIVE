CREATE TABLE "competition_division_cycles" (
  "id" UUID NOT NULL,
  "season_id" UUID NOT NULL,
  "starts_at" TIMESTAMPTZ(3) NOT NULL,
  "ends_at" TIMESTAMPTZ(3) NOT NULL,
  "created_by_id" UUID NOT NULL,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "competition_division_cycles_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "competition_division_cycles_season_id_starts_at_key"
ON "competition_division_cycles"("season_id", "starts_at");
CREATE INDEX "competition_division_cycles_season_id_ends_at_idx"
ON "competition_division_cycles"("season_id", "ends_at");

ALTER TABLE "competition_division_cycles"
ADD CONSTRAINT "competition_division_cycles_season_id_fkey"
FOREIGN KEY ("season_id") REFERENCES "competition_seasons"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE UNIQUE INDEX "competition_point_entries_one_weekly_tournament_winner"
ON "competition_point_entries"("season_id", "period_key")
WHERE "point_type" = 'PCH' AND "reason" = 'Victoire du tournoi hebdomadaire';
