CREATE TYPE "UserRole" AS ENUM ('MEMBER', 'MODERATOR', 'COMPETITION_ADMIN', 'FINANCE', 'SUPPORT', 'DIRECTION', 'SUPER_ADMIN');
CREATE TYPE "AccountStatus" AS ENUM ('PENDING_VERIFICATION', 'ACTIVE', 'RESTRICTED', 'SUSPENDED', 'CLOSED');

CREATE TABLE "users" (
  "id" UUID NOT NULL,
  "phone" VARCHAR(20) NOT NULL,
  "first_name" VARCHAR(80),
  "birth_date" DATE,
  "city" VARCHAR(100),
  "role" "UserRole" NOT NULL DEFAULT 'MEMBER',
  "status" "AccountStatus" NOT NULL DEFAULT 'PENDING_VERIFICATION',
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "audit_logs" (
  "id" UUID NOT NULL,
  "actor_id" UUID,
  "action" VARCHAR(120) NOT NULL,
  "resource" VARCHAR(120) NOT NULL,
  "resource_id" VARCHAR(120),
  "metadata" JSONB,
  "ip_address" VARCHAR(64),
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "users_phone_key" ON "users"("phone");
CREATE INDEX "users_status_created_at_idx" ON "users"("status", "created_at");
CREATE INDEX "users_city_idx" ON "users"("city");
CREATE INDEX "audit_logs_actor_id_created_at_idx" ON "audit_logs"("actor_id", "created_at");
CREATE INDEX "audit_logs_resource_resource_id_idx" ON "audit_logs"("resource", "resource_id");

ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_actor_id_fkey" FOREIGN KEY ("actor_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
