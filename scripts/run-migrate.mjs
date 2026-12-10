import { readdirSync, readFileSync } from "fs";
import { join } from "path";
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL missing");
  process.exit(1);
}

const only = process.argv[2]; // optional filename filter, e.g. 0003_phase6_growth.sql

const sql = postgres(url, {
  ssl: { rejectUnauthorized: false },
  prepare: false,
  connect_timeout: 20,
  idle_timeout: 30,
  max: 1,
});

function isIgnorable(err) {
  const msg = String(err?.message || err);
  return (
    /already exists/i.test(msg) ||
    /duplicate_object/i.test(msg) ||
    /duplicate key/i.test(msg)
  );
}

try {
  await sql`select 1 as ok`;
  console.log("Connected");

  const drizzleDir = join(process.cwd(), "drizzle");
  let files = readdirSync(drizzleDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  if (only) {
    files = files.filter((f) => f === only || f.includes(only));
    if (!files.length) {
      throw new Error(`No migration matched: ${only}`);
    }
  }

  const ran = [];
  const skipped = [];

  for (const file of files) {
    const migration = readFileSync(join(drizzleDir, file), "utf8");
    const statements = migration
      .split("--> statement-breakpoint")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      for (const stmt of statements) {
        try {
          await sql.unsafe(stmt);
        } catch (err) {
          if (isIgnorable(err)) {
            skipped.push(`${file}: ${err.message}`);
            continue;
          }
          throw err;
        }
      }
      ran.push(file);
      console.log("OK", file);
    } catch (err) {
      if (isIgnorable(err)) {
        skipped.push(`${file}: ${err.message}`);
        console.log("SKIP", file, "-", err.message);
        continue;
      }
      throw err;
    }
  }

  const tables = await sql`
    select table_name
    from information_schema.tables
    where table_schema = 'public'
      and table_name in (
        'contact_messages',
        'newsletter_subscribers',
        'coupons',
        'coupon_redemptions'
      )
    order by table_name
  `;
  const orderCols = await sql`
    select column_name
    from information_schema.columns
    where table_name = 'orders'
      and column_name in ('discount_cents', 'coupon_code')
    order by column_name
  `;
  const reviewCols = await sql`
    select column_name
    from information_schema.columns
    where table_name = 'reviews'
      and column_name in ('display_name', 'is_published')
    order by column_name
  `;
  const coupon = await sql`
    select code, percent_off, is_active
    from coupons
    where upper(code) = 'SEMZI10'
    limit 1
  `;

  console.log(
    JSON.stringify(
      {
        success: true,
        files: ran,
        skippedCount: skipped.length,
        tables: tables.map((t) => t.table_name),
        orderCols: orderCols.map((c) => c.column_name),
        reviewCols: reviewCols.map((c) => c.column_name),
        welcomeCoupon: coupon[0] ?? null,
      },
      null,
      2
    )
  );
} catch (e) {
  console.error("FAIL", e?.message || e);
  process.exitCode = 1;
} finally {
  await sql.end().catch(() => {});
}
