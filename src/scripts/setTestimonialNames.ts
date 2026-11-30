/**
 * Adds `personName` to testimonials, matched by project / location
 * (`clientName.en`), on the home, projects and project detail pages.
 *
 * 1. Fill in testimonialNames.json with the real names of clients who agreed
 *    to be quoted. Rows with an empty `en` are ignored.
 * 2. Preview (writes nothing):  npx tsx src/scripts/setTestimonialNames.ts
 * 3. Save to the database:      npx tsx src/scripts/setTestimonialNames.ts --apply
 *
 * Testimonials that already have a person name are left alone.
 */
import "dotenv/config";
import { readFileSync } from "node:fs";
import mongoose from "mongoose";
import HomePage from "../models/homePage.model.ts";
import ProjectPage from "../models/projectPage.model.ts";
import ProjectDetailPage from "../models/projectDetailPage.model.ts";

interface NameRow {
  place: string;
  en: string;
  ar: string;
}

const APPLY = process.argv.includes("--apply");

const rows: NameRow[] = JSON.parse(
  readFileSync(new URL("./testimonialNames.json", import.meta.url), "utf8"),
);
const names = new Map(
  rows.filter((r) => r.en.trim()).map((r) => [r.place.trim(), r]),
);

const TARGETS = [
  { model: HomePage, path: "sections.testimonials.testimonials" },
  { model: ProjectPage, path: "sections.testimonials.testimonials" },
  { model: ProjectDetailPage, path: "sections.testimonial.testimonials" },
] as const;

async function run() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) throw new Error("MONGODB_URI is not defined");

  await mongoose.connect(mongoUri);
  console.log(
    `Connected to ${mongoose.connection.host} / ${mongoose.connection.name}`,
  );
  console.log(APPLY ? "Mode: APPLY" : "Mode: preview (nothing is written)");

  for (const { model, path } of TARGETS) {
    const pages: any[] = await (model as mongoose.Model<any>).find().lean();

    for (const page of pages) {
      const items: any[] =
        path.split(".").reduce((value: any, key) => value?.[key], page) ?? [];
      const updates: Record<string, { en: string; ar: string }> = {};

      items.forEach((item, index) => {
        const place = item.clientName?.en?.trim() ?? "";
        const label = `${model.modelName} "${page.slug}" - ${place}`;
        const row = names.get(place);

        if (item.personName?.en) {
          console.log(`  keep  ${label} (already ${item.personName.en})`);
        } else if (!row) {
          console.log(`  skip  ${label} (no name provided)`);
        } else {
          console.log(`  set   ${label} -> ${row.en}`);
          updates[`${path}.${index}.personName`] = {
            en: row.en.trim(),
            ar: row.ar.trim() || row.en.trim(),
          };
        }
      });

      if (APPLY && Object.keys(updates).length > 0) {
        await (model as mongoose.Model<any>).updateOne(
          { _id: page._id },
          { $set: updates },
        );
      }
    }
  }

  await mongoose.disconnect();
}

run().catch(async (error) => {
  console.error("Failed:", error instanceof Error ? error.message : error);
  await mongoose.disconnect();
  process.exit(1);
});
