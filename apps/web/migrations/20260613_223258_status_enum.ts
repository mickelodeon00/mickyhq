import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published', 'archived');
  ALTER TABLE "projects" ALTER COLUMN "status" SET DEFAULT 'draft'::"public"."enum_projects_status";
  ALTER TABLE "projects" ALTER COLUMN "status" SET DATA TYPE "public"."enum_projects_status" USING "status"::"public"."enum_projects_status";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ALTER COLUMN "status" SET DATA TYPE varchar;
  ALTER TABLE "projects" ALTER COLUMN "status" SET DEFAULT 'draft';
  DROP TYPE "public"."enum_projects_status";`)
}
