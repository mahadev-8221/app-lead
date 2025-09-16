"use server";
import { redirect } from "next/navigation";
import { db } from "@/src/db/client";
import { buyers, buyerHistory } from "@/src/db/schema";
import { BuyerCreateSchema } from "@/src/validation/buyer";
import { getCurrentUser } from "@/src/auth/session";
import { randomUUID } from "crypto";

export async function importCsv(formData: FormData) {
	const user = await getCurrentUser();
	if (!user) {
		throw new Error("Not authenticated");
	}

	const file = formData.get("file") as File;
	if (!file) {
		throw new Error("No file provided");
	}

	const text = await file.text();
	const lines = text.split("\n").filter((l) => l.trim());
	if (lines.length === 0) {
		throw new Error("Empty CSV");
	}

	const header = lines[0].split(",").map((h) => h.trim().toLowerCase());
	const expected = [
		"fullname",
		"email",
		"phone",
		"city",
		"propertytype",
		"bhk",
		"purpose",
		"budgetmin",
		"budgetmax",
		"timeline",
		"source",
		"notes",
		"tags",
		"status",
	];
	if (header.join(",") !== expected.join(",")) {
		throw new Error(`Invalid header. Expected: ${expected.join(",")}`);
	}

	const errors: string[] = [];
	const validRows: any[] = [];

	for (let i = 1; i < lines.length; i++) {
		const row = lines[i].split(",").map((c) => c.trim());
		if (row.length !== expected.length) {
			errors.push(
				`Row ${i + 1}: Expected ${expected.length} columns, got ${row.length}`
			);
			continue;
		}

		const parseNum = (v: string) => {
			if (v === "") return undefined;
			const num = Number(v);
			return isNaN(num) ? undefined : num;
		};
		const parseTags = (v: string) =>
			v === "" ? undefined : v.split(",").map((s) => s.trim()).filter(Boolean);

		const raw = {
			fullName: row[0],
			email: row[1] || undefined,
			phone: row[2],
			city: row[3],
			propertyType: row[4],
			bhk: row[5] || undefined,
			purpose: row[6],
			budgetMin: parseNum(row[7]),
			budgetMax: parseNum(row[8]),
			timeline: row[9],
			source: row[10],
			notes: row[11] || undefined,
			tags: parseTags(row[12]),
			status: row[13] || "New",
		};

		const parsed = BuyerCreateSchema.safeParse(raw);
		if (!parsed.success) {
			errors.push(
				`Row ${i + 1}: ${parsed.error.errors
					.map((e) => e.message)
					.join(", ")}`
			);
			continue;
		}

		validRows.push(parsed.data);
	}

	if (errors.length > 0) {
		throw new Error(
			`Import failed with ${errors.length} errors:\n${errors
				.slice(0, 10)
				.join("\n")}${errors.length > 10 ? `\n...and ${errors.length - 10} more` : ""}`
		);
	}

	if (validRows.length === 0) {
		throw new Error("No valid rows to import");
	}

	// ✅ Fixed: async transaction
	await db.transaction(async (tx) => {
		for (const data of validRows) {
			const id = randomUUID();
			const now = Math.floor(Date.now() / 1000);

			await tx.insert(buyers).values({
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

			await tx.insert(buyerHistory).values({
				id: randomUUID(),
				buyerId: id,
				changedBy: user.id,
				changedAt: now,
				diff: JSON.stringify({ created: true, source: "csv_import" }),
			});
		}
	});

	redirect(`/buyers?imported=${validRows.length}`);
}
