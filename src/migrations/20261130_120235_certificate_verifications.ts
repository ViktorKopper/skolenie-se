import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_certificate_verifications_result" AS ENUM('valid', 'expiring', 'expired', 'revoked', 'invalid', 'demo');
  CREATE TABLE "certificate_verifications" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"certificate_id" integer,
  	"result" "enum_certificate_verifications_result" NOT NULL,
  	"user_id" integer,
  	"ip" varchar,
  	"user_agent" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "certificate_verifications_id" integer;
  ALTER TABLE "certificate_verifications" ADD CONSTRAINT "certificate_verifications_certificate_id_certificates_id_fk" FOREIGN KEY ("certificate_id") REFERENCES "public"."certificates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "certificate_verifications" ADD CONSTRAINT "certificate_verifications_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "certificate_verifications_number_idx" ON "certificate_verifications" USING btree ("number");
  CREATE INDEX "certificate_verifications_certificate_idx" ON "certificate_verifications" USING btree ("certificate_id");
  CREATE INDEX "certificate_verifications_result_idx" ON "certificate_verifications" USING btree ("result");
  CREATE INDEX "certificate_verifications_user_idx" ON "certificate_verifications" USING btree ("user_id");
  CREATE INDEX "certificate_verifications_updated_at_idx" ON "certificate_verifications" USING btree ("updated_at");
  CREATE INDEX "certificate_verifications_created_at_idx" ON "certificate_verifications" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_certificate_verifications_fk" FOREIGN KEY ("certificate_verifications_id") REFERENCES "public"."certificate_verifications"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_certificate_verifications__idx" ON "payload_locked_documents_rels" USING btree ("certificate_verifications_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "certificate_verifications" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "certificate_verifications" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_certificate_verifications_fk";
  
  DROP INDEX "payload_locked_documents_rels_certificate_verifications__idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "certificate_verifications_id";
  DROP TYPE "public"."enum_certificate_verifications_result";`)
}
