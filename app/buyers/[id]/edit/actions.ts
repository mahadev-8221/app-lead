"use server";
import { redirect } from "next/navigation";
import { db } from "@/src/db/client";
import { buyers, buyerHistory } from "@/src/db/schema";
import { BuyerUpdateSchema } from "@/src/validation/buyer";
import { getCurrentUser } from "@/src/auth/session";
import { randomUUID } from "crypto";
import { eq } from "drizzle-orm";

export async function updateBuyer(formData: FormData) {
	const user = await getCurrentUser();
	if (!user) {
		throw new Error("Not authenticated");
	}

	const id = String(formData.get("id") || "");
	const updatedAt = Number(formData.get("updatedAt") || "0");

	// Check ownership and concurrency
	const existing = await db
		.select()
		.from(buyers)
		.where(eq(buyers.id, id))
		.then((r) => r[0]);

	if (!existing || existing.ownerId !== user.id) {
		throw new Error("Not found or not owned by you");
	}
	if (existing.updatedAt !== updatedAt) {
		throw new Error("Record was changed, please refresh");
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

	const raw = {
		fullName: String(formData.get("fullName") || ""),
		email: String(formData.get("email") || ""),
		phone: String(formData.get("phone") || ""),
		city: String(formData.get("city") || ""),
		propertyType: String(formData.get("propertyType") || ""),
		bhk: (() => {
			const bhkValue = formData.get("bhk");
			return bhkValue && String(bhkValue).trim() !== ""
				? String(bhkValue)
				: undefined;
		})(),
		purpose: String(formData.get("purpose") || ""),
		budgetMin: parseNum(formData.get("budgetMin")),
		budgetMax: parseNum(formData.get("budgetMax")),
		timeline: String(formData.get("timeline") || ""),
		source: String(formData.get("source") || ""),
		status: String(formData.get("status") || "New"),
		notes: String(formData.get("notes") || ""),
		tags: parseTags(formData.get("tags")),
	};

	const parsed = BuyerUpdateSchema.safeParse(raw);
	if (!parsed.success) {
		const errs = parsed.error.flatten();
		throw new Error("Validation failed: " + JSON.stringify(errs.fieldErrors));
	}
	const data = parsed.data;
	const now = Math.floor(Date.now() / 1000);

	// Calculate diff
	const diff: Record<string, any> = {};
	for (const [key, value] of Object.entries(data)) {
		if (key === "updatedAt") continue;
		const oldValue = existing[key as keyof typeof existing];
		if (oldValue !== value) {
			diff[key] = { from: oldValue, to: value };
		}
	}

	// ✅ FIXED: async transaction
	await db.transaction(async (tx) => {
		await tx
			.update(buyers)
			.set({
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
				updatedAt: now,
			})
			.where(eq(buyers.id, id));

		if (Object.keys(diff).length > 0) {
			await tx.insert(buyerHistory).values({
				id: randomUUID(),
				buyerId: id,
				changedBy: user.id,
				changedAt: now,
				diff: JSON.stringify(diff),
			});
		}
	});

	redirect(`/buyers/${id}`);
}

export async function deleteBuyer(formData: FormData) {
	const user = await getCurrentUser();
	if (!user) {
		redirect("/login");
	}

	const id = String(formData.get("id") || "");

	// Check ownership
	const existing = await db
		.select()
		.from(buyers)
		.where(eq(buyers.id, id))
		.then((r) => r[0]);

	if (!existing || existing.ownerId !== user!.id) {
		redirect("/buyers?error=not-owned");
	}

	// ✅ FIXED: async transaction
	await db.transaction(async (tx) => {
		// Delete buyer history first
		await tx.delete(buyerHistory).where(eq(buyerHistory.buyerId, id));
		// Delete buyer
		await tx.delete(buyers).where(eq(buyers.id, id));
	});

	redirect("/buyers");
}
