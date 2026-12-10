ALTER TABLE "orders" ADD COLUMN IF NOT EXISTS "discount_cents" integer DEFAULT 0 NOT NULL;
ALTER TABLE "orders" ADD COLUMN IF NOT EXISTS "coupon_code" text;
ALTER TABLE "reviews" ADD COLUMN IF NOT EXISTS "display_name" text;
ALTER TABLE "reviews" ADD COLUMN IF NOT EXISTS "is_published" boolean DEFAULT false NOT NULL;

CREATE TABLE IF NOT EXISTS "contact_messages" (
  "id" serial PRIMARY KEY NOT NULL,
  "first_name" text NOT NULL,
  "last_name" text NOT NULL,
  "email" text NOT NULL,
  "subject" text,
  "message" text NOT NULL,
  "status" text DEFAULT 'new' NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "newsletter_subscribers" (
  "id" serial PRIMARY KEY NOT NULL,
  "email" text NOT NULL,
  "source" text DEFAULT 'site',
  "coupon_code" text,
  "created_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "newsletter_subscribers_email_unique" UNIQUE("email")
);

CREATE TABLE IF NOT EXISTS "coupons" (
  "id" serial PRIMARY KEY NOT NULL,
  "code" text NOT NULL,
  "description" text,
  "percent_off" integer,
  "amount_off_cents" integer,
  "max_redemptions" integer,
  "redemption_count" integer DEFAULT 0 NOT NULL,
  "per_email_once" boolean DEFAULT true NOT NULL,
  "first_order_only" boolean DEFAULT true NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "expires_at" timestamp,
  "created_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "coupons_code_unique" UNIQUE("code")
);

CREATE TABLE IF NOT EXISTS "coupon_redemptions" (
  "id" serial PRIMARY KEY NOT NULL,
  "coupon_id" integer NOT NULL,
  "order_id" integer,
  "email" text NOT NULL,
  "discount_cents" integer NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);

DO $$ BEGIN
  ALTER TABLE "coupon_redemptions"
    ADD CONSTRAINT "coupon_redemptions_coupon_id_coupons_id_fk"
    FOREIGN KEY ("coupon_id") REFERENCES "public"."coupons"("id");
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  ALTER TABLE "coupon_redemptions"
    ADD CONSTRAINT "coupon_redemptions_order_id_orders_id_fk"
    FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id");
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

INSERT INTO "coupons" (
  "code",
  "description",
  "percent_off",
  "per_email_once",
  "first_order_only",
  "is_active"
)
SELECT
  'SEMZI10',
  'Newsletter welcome — 10% off first order',
  10,
  true,
  true,
  true
WHERE NOT EXISTS (
  SELECT 1 FROM "coupons" WHERE upper("code") = 'SEMZI10'
);
