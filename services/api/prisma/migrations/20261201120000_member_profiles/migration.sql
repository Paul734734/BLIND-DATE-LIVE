CREATE TABLE "member_profiles" (
  "id" UUID NOT NULL,
  "user_id" UUID NOT NULL,
  "bio" VARCHAR(500),
  "interests" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "values" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "habits" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "communication_style" VARCHAR(120),
  "relationship_expectations" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "member_profiles_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "matching_preferences" (
  "id" UUID NOT NULL,
  "user_id" UUID NOT NULL,
  "criteria" JSONB NOT NULL,
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "matching_preferences_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "member_profiles_user_id_key" ON "member_profiles"("user_id");
CREATE UNIQUE INDEX "matching_preferences_user_id_key" ON "matching_preferences"("user_id");
ALTER TABLE "member_profiles" ADD CONSTRAINT "member_profiles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "matching_preferences" ADD CONSTRAINT "matching_preferences_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
