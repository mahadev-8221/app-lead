import { z } from "zod";

export const CityEnum = z.enum(["Chandigarh","Mohali","Zirakpur","Panchkula","Other"]);
export const PropertyTypeEnum = z.enum(["Apartment","Villa","Plot","Office","Retail"]);
export const BhkEnum = z.enum(["1","2","3","4","Studio"]);
export const PurposeEnum = z.enum(["Buy","Rent"]);
export const TimelineEnum = z.enum(["0-3m","3-6m",">6m","Exploring"]);
export const SourceEnum = z.enum(["Website","Referral","Walk-in","Call","Other"]);
export const StatusEnum = z.enum(["New","Qualified","Contacted","Visited","Negotiation","Converted","Dropped"]);

export const BuyerBase = z.object({
	fullName: z.string().trim().min(2).max(80),
	email: z.string().email().optional().or(z.literal('').transform(() => undefined)),
	phone: z.string().regex(/^\d{10,15}$/),
	city: CityEnum,
	propertyType: PropertyTypeEnum,
	bhk: BhkEnum.optional(),
	purpose: PurposeEnum,
	budgetMin: z.number().int().nonnegative().optional(),
	budgetMax: z.number().int().nonnegative().optional(),
	timeline: TimelineEnum,
	source: SourceEnum,
	status: StatusEnum.default("New"),
	notes: z.string().max(1000).optional(),
	tags: z.array(z.string()).optional()
}).refine((data) => !data.budgetMax || !data.budgetMin || data.budgetMax >= data.budgetMin, {
	message: "budgetMax must be ≥ budgetMin when both present",
	path: ["budgetMax"]
});

export const BuyerCreateSchema = BuyerBase;

// Create a simpler update schema without refinements to avoid partial() issues
export const BuyerUpdateSchema = z.object({
	fullName: z.string().trim().min(2).max(80).optional(),
	email: z.string().email().optional().or(z.literal('').transform(() => undefined)),
	phone: z.string().regex(/^\d{10,15}$/).optional(),
	city: CityEnum.optional(),
	propertyType: PropertyTypeEnum.optional(),
	bhk: BhkEnum.optional(),
	purpose: PurposeEnum.optional(),
	budgetMin: z.number().int().nonnegative().optional(),
	budgetMax: z.number().int().nonnegative().optional(),
	timeline: TimelineEnum.optional(),
	source: SourceEnum.optional(),
	status: StatusEnum.optional(),
	notes: z.string().max(1000).optional(),
	tags: z.array(z.string()).optional(),
	updatedAt: z.number().int().optional()
});

export type BuyerCreate = z.infer<typeof BuyerCreateSchema>;
export type BuyerUpdate = z.infer<typeof BuyerUpdateSchema>;


