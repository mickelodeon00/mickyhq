import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ALTER COLUMN "status" SET DATA TYPE varchar;
  ALTER TABLE "projects" ALTER COLUMN "status" SET DEFAULT 'draft';
  ALTER TABLE "projects" ALTER COLUMN "category" SET DATA TYPE varchar;
  ALTER TABLE "projects" ADD COLUMN "_order" varchar;
  CREATE INDEX "projects__order_idx" ON "projects" USING btree ("_order");
  ALTER TABLE "projects" DROP COLUMN "order";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum_projects_category";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published', 'archived');
  CREATE TYPE "public"."enum_projects_category" AS ENUM('fullstack', 'frontend', 'backend', 'mobile', 'other');
  DROP INDEX "projects__order_idx";
  ALTER TABLE "projects" ALTER COLUMN "status" SET DEFAULT 'draft'::"public"."enum_projects_status";
  ALTER TABLE "projects" ALTER COLUMN "status" SET DATA TYPE "public"."enum_projects_status" USING "status"::"public"."enum_projects_status";
  ALTER TABLE "projects" ALTER COLUMN "category" SET DATA TYPE "public"."enum_projects_category" USING "category"::"public"."enum_projects_category";
  ALTER TABLE "projects" ADD COLUMN "order" numeric;
  ALTER TABLE "projects" DROP COLUMN "_order";`)
}
