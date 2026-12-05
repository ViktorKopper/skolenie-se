import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_phishing_results_notified_kind" AS ENUM('test', 'info');
  ALTER TABLE "phishing_results" ADD COLUMN "notified_kind" "enum_phishing_results_notified_kind";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "phishing_results" DROP COLUMN "notified_kind";
  DROP TYPE "public"."enum_phishing_results_notified_kind";`)
}
