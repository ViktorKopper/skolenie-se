import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_modules_icon" AS ENUM('mask', 'shield', 'key', 'laptop', 'cloud', 'alert', 'book');
  CREATE TABLE "modules" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 1,
  	"icon" "enum_modules_icon" DEFAULT 'shield',
  	"required" boolean DEFAULT true,
  	"published" boolean DEFAULT true,
  	"description" varchar,
  	"course_title" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "topics" ADD COLUMN "module_id" integer;
  ALTER TABLE "test_results" ADD COLUMN "module_id" integer;
  ALTER TABLE "certificates" ADD COLUMN "module_id" integer;
  ALTER TABLE "certificates" ADD COLUMN "course_title" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "modules_id" integer;
  CREATE UNIQUE INDEX "modules_slug_idx" ON "modules" USING btree ("slug");
  CREATE INDEX "modules_updated_at_idx" ON "modules" USING btree ("updated_at");
  CREATE INDEX "modules_created_at_idx" ON "modules" USING btree ("created_at");
  ALTER TABLE "topics" ADD CONSTRAINT "topics_module_id_modules_id_fk" FOREIGN KEY ("module_id") REFERENCES "public"."modules"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "test_results" ADD CONSTRAINT "test_results_module_id_modules_id_fk" FOREIGN KEY ("module_id") REFERENCES "public"."modules"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "certificates" ADD CONSTRAINT "certificates_module_id_modules_id_fk" FOREIGN KEY ("module_id") REFERENCES "public"."modules"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_modules_fk" FOREIGN KEY ("modules_id") REFERENCES "public"."modules"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "topics_module_idx" ON "topics" USING btree ("module_id");
  CREATE INDEX "test_results_module_idx" ON "test_results" USING btree ("module_id");
  CREATE INDEX "certificates_module_idx" ON "certificates" USING btree ("module_id");
  CREATE INDEX "payload_locked_documents_rels_modules_id_idx" ON "payload_locked_documents_rels" USING btree ("modules_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "modules" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "modules" CASCADE;
  ALTER TABLE "topics" DROP CONSTRAINT "topics_module_id_modules_id_fk";
  
  ALTER TABLE "test_results" DROP CONSTRAINT "test_results_module_id_modules_id_fk";
  
  ALTER TABLE "certificates" DROP CONSTRAINT "certificates_module_id_modules_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_modules_fk";
  
  DROP INDEX "topics_module_idx";
  DROP INDEX "test_results_module_idx";
  DROP INDEX "certificates_module_idx";
  DROP INDEX "payload_locked_documents_rels_modules_id_idx";
  ALTER TABLE "topics" DROP COLUMN "module_id";
  ALTER TABLE "test_results" DROP COLUMN "module_id";
  ALTER TABLE "certificates" DROP COLUMN "module_id";
  ALTER TABLE "certificates" DROP COLUMN "course_title";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "modules_id";
  DROP TYPE "public"."enum_modules_icon";`)
}
