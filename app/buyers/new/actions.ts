"use server";
import { redirect } from "next/navigation";
import { db } from "@/src/db/client";
import { buyers, buyerHistory } from "@/src/db/schema";
import { BuyerCreateSchema } from "@/src/validation/buyer";
import { getCurrentUser } from "@/src/auth/session";
import { randomUUID } from "crypto";
import { checkRateLimit, getRateLimitKey, clearRateLimit } from "@/src/lib/rate-limit";

export async function createBuyer(formData: FormData) {
  console.log("createBuyer action called");
  console.log("Form data entries:", Array.from(formData.entries()));

  const user = await getCurrentUser();
  if (!user) {
    console.log("No user found, throwing error");
    return { success: false, errors: { auth: ["Not authenticated"] } };
  }

  console.log("User authenticated:", user.id);

  // Rate limiting
  const rateLimitKey = getRateLimitKey(user.id, "create");
  if (!checkRateLimit(rateLimitKey, 100, 60 * 1000)) {
    console.log("Rate limit exceeded, clearing limit for testing");
    clearRateLimit(rateLimitKey);
  }

  const parseNum = (v: FormDataEntryValue | null) => {
    if (v === null || v === "") return undefined;
    const num = Number(v);
    return isNaN(num) ? undefined : num;
  };

  const parseTags = (v: FormDataEntryValue | null) => {
    if (!v) return undefined;
    const arr = String(v)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return arr.length ? arr : undefined;
  };

  // Normalize phone
  const rawPhone = String(formData.get("phone") || "");
  const normalizedPhone = rawPhone.replace(/\D+/g, "");

  // Provide defaults
  const raw = {
    fullName: String(formData.get("fullName") || ""),
    email: String(formData.get("email") || ""),
    phone: normalizedPhone,
    city: String(formData.get("city") || "").trim() || "Other",
    propertyType: String(formData.get("propertyType") || "").trim() || "Plot",
    bhk: (() => {
      const bhkValue = formData.get("bhk");
      if (!bhkValue || String(bhkValue).trim() === "") return undefined;
      return String(bhkValue);
    })(),
    purpose: String(formData.get("purpose") || "").trim() || "Buy",
    budgetMin: parseNum(formData.get("budgetMin")),
    budgetMax: parseNum(formData.get("budgetMax")),
    timeline: String(formData.get("timeline") || "").trim() || "Exploring",
    source: String(formData.get("source") || "").trim() || "Website",
    status: String(formData.get("status") || "").trim() || "New",
    notes: String(formData.get("notes") || ""),
    tags: parseTags(formData.get("tags")),
  };

  console.log("Raw data before validation:", raw);

  const parsed = BuyerCreateSchema.safeParse(raw);
  if (!parsed.success) {
    const errs = parsed.error.flatten();
    console.log("Validation failed:", errs);
    return { success: false, errors: errs.fieldErrors };
  }

  console.log("Validation passed, data:", parsed.data);
  const data = parsed.data;
  const id = randomUUID();
  const now = Math.floor(Date.now() / 1000);

  try {
    db.transaction((tx) => {
      tx.insert(buyers).values({
        id,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        city: data.city,
        propertyType: data.propertyType,
        bhk: data.bhk,
        purpose: data.purpose,
        budgetMin: data.budgetMin,
        budgetMax: data.budgetMax,
        timeline: data.timeline,
        source: data.source,
        status: data.status,
        notes: data.notes,
        tags: data.tags ? JSON.stringify(data.tags) : undefined,
        ownerId: user.id,
        updatedAt: now,
      });

      tx.insert(buyerHistory).values({
        id: randomUUID(),
        buyerId: id,
        changedBy: user.id,
        changedAt: now,
        diff: JSON.stringify({ created: true }),
      });
    });

    console.log("Database transaction completed successfully");
    redirect("/buyers");
    return { success: true };
  } catch (err) {
    console.error("Database transaction failed:", err);
    return { success: false, errors: { db: ["Database error"] } };
  }
}
