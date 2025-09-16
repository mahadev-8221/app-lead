import { NextRequest, NextResponse } from "next/server";
import { db } from "@/src/db/client";
import { buyers } from "@/src/db/schema";
import { eq, and, like, sql } from "drizzle-orm";
import { getCurrentUser } from "@/src/auth/session";

export async function GET(request: NextRequest) {
	const user = await getCurrentUser();
	if (!user) {
		return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
	}

	const searchParams = request.nextUrl.searchParams;
	const search = searchParams.get('search') || "";
	const city = searchParams.get('city') || "";
	const propertyType = searchParams.get('propertyType') || "";
	const status = searchParams.get('status') || "";
	const timeline = searchParams.get('timeline') || "";

	const where = and(
		search ? like(buyers.fullName, `%${search}%`) : undefined,
		city ? eq(buyers.city, city) : undefined,
		propertyType ? eq(buyers.propertyType, propertyType) : undefined,
		status ? eq(buyers.status, status) : undefined,
		timeline ? eq(buyers.timeline, timeline) : undefined
	);

	const items = await db.select().from(buyers).where(where).orderBy(sql`${buyers.updatedAt} DESC`);

	const csvHeader = "fullName,email,phone,city,propertyType,bhk,purpose,budgetMin,budgetMax,timeline,source,notes,tags,status\n";
	const csvRows = items.map(item => {
		const tags = item.tags ? JSON.parse(item.tags).join(',') : '';
		return [
			escapeCsv(item.fullName),
			escapeCsv(item.email || ''),
			escapeCsv(item.phone),
			escapeCsv(item.city),
			escapeCsv(item.propertyType),
			escapeCsv(item.bhk || ''),
			escapeCsv(item.purpose),
			item.budgetMin || '',
			item.budgetMax || '',
			escapeCsv(item.timeline),
			escapeCsv(item.source),
			escapeCsv(item.notes || ''),
			escapeCsv(tags),
			escapeCsv(item.status)
		].join(',');
	});

	const csv = csvHeader + csvRows.join('\n');

	return new NextResponse(csv, {
		headers: {
			'Content-Type': 'text/csv',
			'Content-Disposition': 'attachment; filename="buyers.csv"'
		}
	});
}

function escapeCsv(value: string): string {
	if (value.includes(',') || value.includes('"') || value.includes('\n')) {
		return `"${value.replace(/"/g, '""')}"`;
	}
	return value;
}










