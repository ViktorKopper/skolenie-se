import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "phishing_campaigns" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"gophish_id" numeric NOT NULL,
  	"first_event_at" timestamp(3) with time zone,
  	"last_event_at" timestamp(3) with time zone,
  	"notified_at" timestamp(3) with time zone,
  	"due_date" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "phishing_results" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"campaign_id" integer NOT NULL,
  	"email" varchar NOT NULL,
  	"user_id" integer,
  	"sent_at" timestamp(3) with time zone,
  	"opened_at" timestamp(3) with time zone,
  	"clicked_at" timestamp(3) with time zone,
  	"submitted_at" timestamp(3) with time zone,
  	"reported_at" timestamp(3) with time zone,
  	"clicks" numeric DEFAULT 0,
  	"send_error" boolean DEFAULT false,
  	"notified_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "phishing_campaigns_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "phishing_results_id" integer;
  ALTER TABLE "phishing_results" ADD CONSTRAINT "phishing_results_campaign_id_phishing_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."phishing_campaigns"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "phishing_results" ADD CONSTRAINT "phishing_results_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "phishing_campaigns_gophish_id_idx" ON "phishing_campaigns" USING btree ("gophish_id");
  CREATE INDEX "phishing_campaigns_updated_at_idx" ON "phishing_campaigns" USING btree ("updated_at");
  CREATE INDEX "phishing_campaigns_created_at_idx" ON "phishing_campaigns" USING btree ("created_at");
  CREATE INDEX "phishing_results_campaign_idx" ON "phishing_results" USING btree ("campaign_id");
  CREATE INDEX "phishing_results_email_idx" ON "phishing_results" USING btree ("email");
  CREATE INDEX "phishing_results_user_idx" ON "phishing_results" USING btree ("user_id");
  CREATE INDEX "phishing_results_updated_at_idx" ON "phishing_results" USING btree ("updated_at");
  CREATE INDEX "phishing_results_created_at_idx" ON "phishing_results" USING btree ("created_at");
  CREATE UNIQUE INDEX "campaign_email_idx" ON "phishing_results" USING btree ("campaign_id","email");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_phishing_campaigns_fk" FOREIGN KEY ("phishing_campaigns_id") REFERENCES "public"."phishing_campaigns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_phishing_results_fk" FOREIGN KEY ("phishing_results_id") REFERENCES "public"."phishing_results"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_phishing_campaigns_id_idx" ON "payload_locked_documents_rels" USING btree ("phishing_campaigns_id");
  CREATE INDEX "payload_locked_documents_rels_phishing_results_id_idx" ON "payload_locked_documents_rels" USING btree ("phishing_results_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "phishing_campaigns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "phishing_results" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "phishing_campaigns" CASCADE;
  DROP TABLE "phishing_results" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_phishing_campaigns_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_phishing_results_fk";
  
  DROP INDEX "payload_locked_documents_rels_phishing_campaigns_id_idx";
  DROP INDEX "payload_locked_documents_rels_phishing_results_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "phishing_campaigns_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "phishing_results_id";`)
}
