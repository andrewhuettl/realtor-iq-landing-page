import { z } from "zod";
import ExcelJS from "exceljs";
import path from "path";

import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { leads } from "~/server/db/schema";

const LEAD_TRACKER_PATH = path.join(
  process.env.HOME ?? "/Users/andrewhuettl",
  "RealEstate-HQ/Leads/Lead-Tracker.xlsx"
);

async function appendToLeadTracker(input: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  currentAddress?: string;
  bedsMin: number;
  bedsMax: number;
  bathsMin: number;
  bathsMax: number;
  priceMax: number;
  desiredLocation: string;
}) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(LEAD_TRACKER_PATH);

  const sheet = workbook.getWorksheet("Active Leads");
  if (!sheet) throw new Error("Active Leads sheet not found");

  // Find the next lead number
  const lastRow = sheet.rowCount;
  const lastLeadNum = (sheet.getRow(lastRow).getCell(1).value as number) ?? 0;

  const bedsDisplay =
    input.bedsMin === input.bedsMax
      ? `${input.bedsMin}`
      : `${input.bedsMin}-${input.bedsMax}`;

  const notes = [
    input.currentAddress ? `Selling: ${input.currentAddress}.` : "",
    `Baths: ${input.bathsMin === input.bathsMax ? input.bathsMin : `${input.bathsMin}-${input.bathsMax}`}.`,
    "Source: Client Input Form.",
  ]
    .filter(Boolean)
    .join(" ");

  const now = new Date();

  sheet.addRow([
    lastLeadNum + 1,         // Lead #
    input.firstName,          // First Name
    input.lastName,           // Last Name
    input.phone,              // Phone
    input.email,              // Email
    null,                     // Preferred Contact
    "Website",                // Lead Source
    input.currentAddress ? "Both" : "Buyer", // Type
    "New",                    // Status
    0,                                                              // Price Range Low
    input.priceMax >= 1000000 ? "1,000,000+" : input.priceMax,      // Price Range High
    bedsDisplay,              // Bedrooms
    input.desiredLocation,    // Area/Town
    notes,                    // Notes
    now,                      // Date Added
    null,                     // Last Contact
    now,                      // Next Follow-Up
    null,                     // Follow-Up Notes
  ]);

  await workbook.xlsx.writeFile(LEAD_TRACKER_PATH);
}

export const leadRouter = createTRPCRouter({
  create: publicProcedure
    .input(
      z.object({
        firstName: z.string().min(1, "First name is required"),
        lastName: z.string().min(1, "Last name is required"),
        email: z.string().email("Please enter a valid email"),
        phone: z.string().min(1, "Phone number is required"),
        currentAddress: z.string().optional(),
        bedsMin: z.number().int().min(1).max(6),
        bedsMax: z.number().int().min(1).max(6),
        bathsMin: z.number().int().min(1).max(6),
        bathsMax: z.number().int().min(1).max(6),
        priceMax: z.number().int().min(0).max(1050000),
        desiredLocation: z.string().min(1, "Please describe your desired location"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Save to database
      await ctx.db.insert(leads).values({
        firstName: input.firstName,
        lastName: input.lastName,
        email: input.email,
        phone: input.phone,
        currentAddress: input.currentAddress ?? null,
        bedsMin: input.bedsMin,
        bedsMax: input.bedsMax,
        bathsMin: input.bathsMin,
        bathsMax: input.bathsMax,
        priceMax: input.priceMax,
        desiredLocation: input.desiredLocation,
      });

      // Append to Lead-Tracker.xlsx
      try {
        await appendToLeadTracker(input);
      } catch (err) {
        console.error("Failed to write to Lead-Tracker.xlsx:", err);
        // Don't fail the whole submission if the spreadsheet write fails
      }

      return { success: true };
    }),
});
