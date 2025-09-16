import { db } from "@/src/db/client";
import { buyers, buyerHistory } from "@/src/db/schema";
import { eq, desc } from "drizzle-orm";
import { getCurrentUser } from "@/src/auth/session";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function BuyerDetailPage({ params }: { params: { id: string } }) {
	const user = await getCurrentUser();
	if (!user) {
		return <div>Please log in.</div>;
	}

	const [buyer, history] = await Promise.all([
		db.select().from(buyers).where(eq(buyers.id, params.id)).then(r => r[0]),
		db.select().from(buyerHistory).where(eq(buyerHistory.buyerId, params.id)).orderBy(desc(buyerHistory.changedAt)).limit(5)
	]);

	if (!buyer) {
		notFound();
	}

	const tags = buyer.tags ? JSON.parse(buyer.tags) : [];

	return (
		<div>
			<h2>Buyer Details</h2>
			<div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
				<Link href="/buyers">← Back to List</Link>
				<Link href={`/buyers/${params.id}/edit`}>Edit</Link>
			</div>
			<div style={{ display: 'grid', gap: 12, maxWidth: 800 }}>
				<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 20, backgroundColor: '#f9f9f9', borderRadius: 8, border: '1px solid #ddd' }}>
					<div>
						<h3 style={{ margin: '0 0 12px 0', color: '#333' }}>Contact Information</h3>
						<div style={{ display: 'grid', gap: 8 }}>
							<div><strong>Name:</strong> {buyer.fullName}</div>
							<div><strong>Email:</strong> {buyer.email || '-'}</div>
							<div><strong>Phone:</strong> {buyer.phone}</div>
							<div><strong>City:</strong> {buyer.city}</div>
						</div>
					</div>
					<div>
						<h3 style={{ margin: '0 0 12px 0', color: '#333' }}>Property Details</h3>
						<div style={{ display: 'grid', gap: 8 }}>
							<div><strong>Property Type:</strong> {buyer.propertyType}</div>
							{buyer.bhk && <div><strong>BHK:</strong> {buyer.bhk}</div>}
							<div><strong>Purpose:</strong> {buyer.purpose}</div>
							<div><strong>Budget:</strong> {buyer.budgetMin && buyer.budgetMax ? `${buyer.budgetMin}-${buyer.budgetMax}` : buyer.budgetMin || buyer.budgetMax || '-'}</div>
						</div>
					</div>
				</div>
				
				<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, padding: 20, backgroundColor: '#f9f9f9', borderRadius: 8, border: '1px solid #ddd' }}>
					<div>
						<h3 style={{ margin: '0 0 12px 0', color: '#333' }}>Lead Information</h3>
						<div style={{ display: 'grid', gap: 8 }}>
							<div><strong>Timeline:</strong> {buyer.timeline}</div>
							<div><strong>Source:</strong> {buyer.source}</div>
							<div><strong>Status:</strong> {buyer.status}</div>
							<div><strong>Created By:</strong> {buyer.ownerId}</div>
						</div>
					</div>
					<div>
						<h3 style={{ margin: '0 0 12px 0', color: '#333' }}>Additional Details</h3>
						<div style={{ display: 'grid', gap: 8 }}>
							{buyer.notes && <div><strong>Notes:</strong> {buyer.notes}</div>}
							{tags.length > 0 && <div><strong>Tags:</strong> {tags.join(', ')}</div>}
							<div><strong>Last Updated:</strong> {new Date(buyer.updatedAt * 1000).toLocaleString()}</div>
						</div>
					</div>
				</div>
			</div>
			{history.length > 0 && (
				<div style={{ marginTop: 24 }}>
					<h3>Recent Changes</h3>
					<div style={{ display: 'grid', gap: 8 }}>
						{history.map(h => (
							<div key={h.id} style={{ padding: 8, border: '1px solid #ccc', borderRadius: 4 }}>
								<div><strong>Changed by:</strong> {h.changedBy}</div>
								<div><strong>At:</strong> {new Date(h.changedAt * 1000).toLocaleString()}</div>
								<div><strong>Changes:</strong> {h.diff}</div>
							</div>
						))}
					</div>
				</div>
			)}
		</div>
	);
}


