import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_modules_icon" ADD VALUE 'doc-lock';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "modules" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "modules" ALTER COLUMN "icon" SET DEFAULT 'shield'::text;
  DROP TYPE "public"."enum_modules_icon";
  CREATE TYPE "public"."enum_modules_icon" AS ENUM('mask', 'shield', 'key', 'laptop', 'cloud', 'alert', 'book');
  ALTER TABLE "modules" ALTER COLUMN "icon" SET DEFAULT 'shield'::"public"."enum_modules_icon";
  ALTER TABLE "modules" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_modules_icon" USING "icon"::"public"."enum_modules_icon";`)
}
