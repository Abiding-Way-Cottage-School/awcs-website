ALTER TABLE "form_assignments" ADD COLUMN "notified_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "form_assignments" ADD COLUMN "signer_email" text;--> statement-breakpoint
ALTER TABLE "form_assignments" ADD COLUMN "signature_statement" text;