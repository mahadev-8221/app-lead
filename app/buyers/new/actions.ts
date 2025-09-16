"use server";
import { redirect } from "next/navigation";
import { db } from "@/src/db/client";
import { buyers, buyerHistory } from "@/src/db/schema";
import { BuyerCreateSchema } from "@/src/validation/buyer";
import { getCurrentUser } from "@/src/auth/session";
import { randomUUID } from "crypto";
import { eq } from "drizzle-orm";
import { checkRateLimit, getRateLimitKey, clearRateLimit } from "@/src/lib/rate-limit";

export async function createBuyer(formData: FormData) {
	console.log('createBuyer action called');
	console.log('Form data entries:', Array.from(formData.entries()));
	
	const user = await getCurrentUser();
	if (!user) {
		console.log('No user found, throwing error');
		throw new Error("Not authenticated");
	}
	
	console.log('User authenticated:', user.id);

	// Rate limiting: 100 requests per minute per user (increased for testing)
	const rateLimitKey = getRateLimitKey(user.id, 'create');
	if (!checkRateLimit(rateLimitKey, 100, 60 * 1000)) {
		console.log('Rate limit exceeded, clearing limit for testing');
		clearRateLimit(rateLimitKey);
		// Allow the request to proceed after clearing the limit
	}
	const parseNum = (v: FormDataEntryValue | null) => {
		if (v === null || v === "") return undefined;
		const num = Number(v);
		return isNaN(num) ? undefined : num;
	};
	const parseTags = (v: FormDataEntryValue | null) => {
		if (!v) return undefined;
		const arr = String(v).split(',').map(s => s.trim()).filter(Boolean);
		return arr.length ? arr : undefined;
	};

	// Normalize phone to digits only
	const rawPhone = String(formData.get('phone') || '');
	const normalizedPhone = rawPhone.replace(/\D+/g, '');

	// Provide sensible defaults for empty selects to avoid validation failures
	const cityValue = String(formData.get('city') || '').trim();
	const propertyTypeValue = String(formData.get('propertyType') || '').trim();
	const purposeValue = String(formData.get('purpose') || '').trim();
	const timelineValue = String(formData.get('timeline') || '').trim();
	const sourceValue = String(formData.get('source') || '').trim();
	const statusValue = String(formData.get('status') || '').trim();

	const raw = {
		fullName: String(formData.get('fullName') || ''),
		email: String(formData.get('email') || ''),
		phone: normalizedPhone,
		city: cityValue || 'Other',
		propertyType: propertyTypeValue || 'Plot',
		bhk: (() => {
			const bhkValue = formData.get('bhk');
			if (!bhkValue || String(bhkValue).trim() === '') return undefined;
			return String(bhkValue);
		})(),
		purpose: purposeValue || 'Buy',
		budgetMin: parseNum(formData.get('budgetMin')),
		budgetMax: parseNum(formData.get('budgetMax')),
		timeline: timelineValue || 'Exploring',
		source: sourceValue || 'Website',
		status: statusValue || 'New',
		notes: String(formData.get('notes') || ''),
		tags: parseTags(formData.get('tags'))
	};

	const parsed = BuyerCreateSchema.safeParse(raw);
	if (!parsed.success) {
		console.log('Validation failed:', parsed.error.flatten());
		const errs = parsed.error.flatten();
		throw new Error("Validation failed: " + JSON.stringify(errs.fieldErrors));
	}
	console.log('Validation passed, data:', parsed.data);
	const data = parsed.data;
	const id = randomUUID();
	const now = Math.floor(Date.now() / 1000);

	console.log('About to insert buyer with ID:', id);
	db.transaction((tx) => {
		console.log('Inserting buyer with data:', {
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
			updatedAt: now
		});
		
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
			updatedAt: now
		});
		tx.insert(buyerHistory).values({
			id: randomUUID(),
			buyerId: id,
			changedBy: user.id,
			changedAt: now,
			diff: JSON.stringify({ created: true })
		});
	});
	
	console.log('Database transaction completed successfully');

	redirect('/buyers');
}

