import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_modules_final_test_mode" AS ENUM('random', 'fixed');
  ALTER TYPE "public"."enum_modules_icon" ADD VALUE 'user-shield';
  CREATE TABLE "modules_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  ALTER TABLE "modules" ADD COLUMN "final_test_mode" "enum_modules_final_test_mode" DEFAULT 'random';
  ALTER TABLE "modules" ADD COLUMN "deadline" timestamp(3) with time zone;
  ALTER TABLE "questions" ADD COLUMN "final_only" boolean DEFAULT false;
  ALTER TABLE "questions" ADD COLUMN "module_id" integer;
  ALTER TABLE "modules_rels" ADD CONSTRAINT "modules_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "modules_rels" ADD CONSTRAINT "modules_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "modules_rels_order_idx" ON "modules_rels" USING btree ("order");
  CREATE INDEX "modules_rels_parent_idx" ON "modules_rels" USING btree ("parent_id");
  CREATE INDEX "modules_rels_path_idx" ON "modules_rels" USING btree ("path");
  CREATE INDEX "modules_rels_users_id_idx" ON "modules_rels" USING btree ("users_id");
  ALTER TABLE "questions" ADD CONSTRAINT "questions_module_id_modules_id_fk" FOREIGN KEY ("module_id") REFERENCES "public"."modules"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "questions_module_idx" ON "questions" USING btree ("module_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "modules_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "modules_rels" CASCADE;
  ALTER TABLE "questions" DROP CONSTRAINT "questions_module_id_modules_id_fk";
  
  ALTER TABLE "modules" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "modules" ALTER COLUMN "icon" SET DEFAULT 'shield'::text;
  DROP TYPE "public"."enum_modules_icon";
  CREATE TYPE "public"."enum_modules_icon" AS ENUM('mask', 'shield', 'key', 'laptop', 'cloud', 'alert', 'book', 'doc-lock');
  ALTER TABLE "modules" ALTER COLUMN "icon" SET DEFAULT 'shield'::"public"."enum_modules_icon";
  ALTER TABLE "modules" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_modules_icon" USING "icon"::"public"."enum_modules_icon";
  DROP INDEX "questions_module_idx";
  ALTER TABLE "modules" DROP COLUMN "final_test_mode";
  ALTER TABLE "modules" DROP COLUMN "deadline";
  ALTER TABLE "questions" DROP COLUMN "final_only";
  ALTER TABLE "questions" DROP COLUMN "module_id";
  DROP TYPE "public"."enum_modules_final_test_mode";`)
}
