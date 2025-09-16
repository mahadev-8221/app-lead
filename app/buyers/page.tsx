export const dynamic = 'force-dynamic';
export const revalidate = 0;

import { db } from "@/src/db/client";
import { buyers } from "@/src/db/schema";
import { desc, eq, and, like, sql } from "drizzle-orm";
import { getCurrentUser } from "@/src/auth/session";
import { deleteBuyer } from "./[id]/edit/actions";
import Link from "next/link";

type SearchParams = {
	page?: string;
	search?: string;
	city?: string;
	propertyType?: string;
	status?: string;
	timeline?: string;
	sort?: string;
	error?: string;
};

export default async function BuyersPage({ searchParams }: { searchParams: SearchParams }) {
	const user = await getCurrentUser();
	if (!user) {
		return <div>Please log in.</div>;
	}

	const search = searchParams.search || "";
	const city = searchParams.city || "";
	const propertyType = searchParams.propertyType || "";
	const status = searchParams.status || "";
	const timeline = searchParams.timeline || "";
	const sortParam = searchParams.sort || "updatedAt";
	const sortDir = sortParam.startsWith("-") ? "desc" : "asc";
	const sortField = sortParam.replace(/^-/, "");
	const error = searchParams.error || "";

	// Build conditions dynamically
	const conditions = [
		search ? like(buyers.fullName, `%${search}%`) : undefined,
		city ? eq(buyers.city, city) : undefined,
		propertyType ? eq(buyers.propertyType, propertyType) : undefined,
		status ? eq(buyers.status, status) : undefined,
		timeline ? eq(buyers.timeline, timeline) : undefined
	].filter(Boolean) as any[];
	const where = conditions.length ? and(...conditions) : undefined;

	// Sanitize sort field
	const sortable: Record<string, any> = {
		updatedAt: buyers.updatedAt,
		fullName: buyers.fullName
	};
	const sortColumn = sortable[sortField] || buyers.updatedAt;

	// Query all matching items without pagination
	let itemsQuery = db.select().from(buyers);
	if (where) itemsQuery = itemsQuery.where(where);
	itemsQuery = itemsQuery.orderBy(
		sortDir === "desc" ? desc(sortColumn) : sql`${sortColumn} ASC`
	);

	let countQuery = db.select({ count: sql<number>`count(*)` }).from(buyers);
	if (where) countQuery = countQuery.where(where);

	const [items, total] = await Promise.all([
		itemsQuery,
		countQuery.then(r => r[0]?.count || 0)
	]);

	return (
		<div>
			{error && (
				<div style={{
					marginBottom: 16,
					padding: 12,
					borderRadius: 8,
					backgroundColor: '#f8d7da',
					color: '#721c24',
					border: '1px solid #f5c6cb'
				}}>
					{error === 'not-owned' ? 'You cannot delete a lead you do not own.' : error}
				</div>
			)}
			<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
				<h2 style={{ margin: 0, fontSize: '2rem', fontWeight: 'bold', color: '#333' }}>All Leads ({total})</h2>
				<Link href="/buyers/new" style={{
					padding: '12px 24px',
					backgroundColor: '#0070f3',
					color: 'white',
					textDecoration: 'none',
					borderRadius: '8px',
					fontWeight: 'bold',
					transition: 'all 0.3s ease'
				}}>
					➕ Create New Lead
				</Link>
			</div>
			<div style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
				<form method="GET" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
					<input name="search" placeholder="Search name" defaultValue={search} />
					<select name="city" defaultValue={city}>
						<option value="">All cities</option>
						<option>Chandigarh</option>
						<option>Mohali</option>
						<option>Zirakpur</option>
						<option>Panchkula</option>
						<option>Other</option>
					</select>
					<select name="propertyType" defaultValue={propertyType}>
						<option value="">All types</option>
						<option>Apartment</option>
						<option>Villa</option>
						<option>Plot</option>
						<option>Office</option>
						<option>Retail</option>
					</select>
					<select name="status" defaultValue={status}>
						<option value="">All statuses</option>
						<option>New</option>
						<option>Qualified</option>
						<option>Contacted</option>
						<option>Visited</option>
						<option>Negotiation</option>
						<option>Converted</option>
						<option>Dropped</option>
					</select>
					<select name="timeline" defaultValue={timeline}>
						<option value="">All timelines</option>
						<option>0-3m</option>
						<option>3-6m</option>
						<option>>6m</option>
						<option>Exploring</option>
					</select>
					<select name="sort" defaultValue={sortParam}>
						<option value="updatedAt">Updated (newest)</option>
						<option value="-updatedAt">Updated (oldest)</option>
						<option value="fullName">Name A-Z</option>
						<option value="-fullName">Name Z-A</option>
					</select>
					<button type="submit">Filter</button>
				</form>
			</div>
			<div style={{ overflow: 'auto', border: '1px solid #ddd', borderRadius: '8px' }}>
				<table style={{ 
					width: '100%', 
					borderCollapse: 'collapse',
					backgroundColor: 'white'
				}}>
					<thead>
						<tr style={{ backgroundColor: '#f8f9fa' }}>
							<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>Name</th>
							<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>Phone</th>
							<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>City</th>
							<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>Property</th>
							<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>Budget</th>
							<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>Timeline</th>
							<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>Status</th>
							<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>Created By</th>
							<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>Updated</th>
							<th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #ddd', fontWeight: '600' }}>Actions</th>
						</tr>
					</thead>
					<tbody>
						{items.map((item, index) => (
							<tr key={item.id} style={{ 
								backgroundColor: index % 2 === 0 ? 'white' : '#f8f9fa',
								borderBottom: '1px solid #eee'
							}}>
								<td style={{ padding: '12px', fontWeight: '500' }}>{item.fullName}</td>
								<td style={{ padding: '12px' }}>{item.phone}</td>
								<td style={{ padding: '12px' }}>{item.city}</td>
								<td style={{ padding: '12px' }}>{item.propertyType}{item.bhk ? ` ${item.bhk}` : ''}</td>
								<td style={{ padding: '12px' }}>{item.budgetMin && item.budgetMax ? `${item.budgetMin}-${item.budgetMax}` : item.budgetMin || item.budgetMax || '-'}</td>
								<td style={{ padding: '12px' }}>{item.timeline}</td>
								<td style={{ padding: '12px' }}>
									<span style={{
										padding: '4px 8px',
										borderRadius: '12px',
										fontSize: '0.8rem',
										fontWeight: '500',
										backgroundColor: item.status === 'New' ? '#e3f2fd' : 
													item.status === 'Qualified' ? '#e8f5e8' :
													item.status === 'Converted' ? '#d4edda' :
													item.status === 'Dropped' ? '#f8d7da' : '#fff3cd',
										color: item.status === 'New' ? '#1976d2' :
												item.status === 'Qualified' ? '#2e7d32' :
												item.status === 'Converted' ? '#155724' :
												item.status === 'Dropped' ? '#721c24' : '#856404'
									}}>
										{item.status}
									</span>
								</td>
								<td style={{ padding: '12px', fontSize: '0.9rem', color: '#666' }}>{item.ownerId}</td>
								<td style={{ padding: '12px', fontSize: '0.9rem', color: '#666' }}>{new Date(item.updatedAt * 1000).toLocaleDateString()}</td>
								<td style={{ padding: '12px' }}>
									<div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
										<Link href={`/buyers/${item.id}`} style={{
											padding: '6px 12px',
											backgroundColor: '#0070f3',
											color: 'white',
											textDecoration: 'none',
											borderRadius: '6px',
											fontSize: '0.85rem',
											fontWeight: '500',
											transition: 'all 0.2s ease',
											display: 'inline-flex',
											alignItems: 'center',
											gap: '4px'
										}}>
											👁️ View
										</Link>
										<Link href={`/buyers/${item.id}/edit`} style={{
											padding: '6px 12px',
											backgroundColor: '#28a745',
											color: 'white',
											textDecoration: 'none',
											borderRadius: '6px',
											fontSize: '0.85rem',
											fontWeight: '500',
											transition: 'all 0.2s ease',
											display: 'inline-flex',
											alignItems: 'center',
											gap: '4px'
										}}>
											✏️ Edit
										</Link>
										{item.ownerId === user.id && (
											<form action={deleteBuyer} style={{ display: 'inline' }}>
												<input type="hidden" name="id" value={item.id} />
												<button type="submit" style={{
													padding: '6px 12px',
													backgroundColor: '#dc3545',
													color: 'white',
													border: 'none',
													borderRadius: '6px',
													fontSize: '0.85rem',
													fontWeight: '500',
													cursor: 'pointer',
													transition: 'all 0.2s ease',
													display: 'inline-flex',
													alignItems: 'center',
													gap: '4px'
												}}>
													🗑️ Delete
												</button>
											</form>
										)}
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}

