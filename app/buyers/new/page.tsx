import { createBuyer } from "./actions";
import { db } from "@/src/db/client";
import { buyers } from "@/src/db/schema";
import { eq, and, like, desc, sql } from "drizzle-orm";
import { getCurrentUser } from "@/src/auth/session";
import Link from "next/link";

export default async function NewBuyerPage({ searchParams }: { searchParams: { success?: string } }) {
	const user = await getCurrentUser();
	if (!user) {
		return <div>Please log in.</div>;
	}

	// Fetch all recent leads from all users
	console.log('Fetching all leads from all users');
	
	// Fetch all leads from all users, ordered by most recent
	const recentLeads = await db.select().from(buyers)
		.orderBy(desc(buyers.updatedAt))
		.limit(20); // Increased limit to show more leads
	
	console.log('Found total leads:', recentLeads.length);
	console.log('All leads data:', recentLeads);

	return (
		<div style={{
			minHeight: '100vh',
			background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
			padding: '40px 20px'
		}}>
			<div style={{ maxWidth: 1000, margin: '0 auto' }}>
				<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
					<h2 style={{
						margin: 0,
						fontSize: '2.2rem',
						fontWeight: 800,
						background: 'linear-gradient(45deg, #fff, #e0e7ff)',
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent',
						backgroundClip: 'text'
					}}>Create Lead</h2>
					<Link href="/buyers" style={{
						padding: '10px 18px',
						backgroundColor: 'rgba(255,255,255,0.2)',
						border: '1px solid rgba(255,255,255,0.35)',
						borderRadius: 10,
						color: 'white',
						textDecoration: 'none',
						fontWeight: 600
					}}>← All Leads</Link>
				</div>

				{searchParams.success === 'true' && (
					<div style={{ 
						padding: 14, 
						backgroundColor: '#d4edda', 
						border: '1px solid #c3e6cb', 
						borderRadius: 8, 
						marginBottom: 16,
						color: '#155724',
						boxShadow: '0 6px 20px rgba(0,0,0,0.1)'
					}}>
						✅ Lead created successfully!
					</div>
				)}

				<div style={{
					background: 'linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0.88))',
					border: '1px solid rgba(0,0,0,0.06)',
					borderRadius: 16,
					boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
					padding: 24,
					marginBottom: 28
				}}>
					<form action={createBuyer} style={{ display: 'grid', gap: 14, gridTemplateColumns: '1fr 1fr', columnGap: 20 }}>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>Full Name</span>
							<input name="fullName" required minLength={2} maxLength={80} style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem' }} />
						</label>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>Email</span>
							<input name="email" type="email" style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem' }} />
						</label>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>Phone</span>
							<input name="phone" required pattern="\d{10,15}" style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem' }} />
						</label>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>City</span>
							<select name="city" required style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem', background: 'white' }}>
								<option value="">Choose your option</option>
								<option>Chandigarh</option>
								<option>Mohali</option>
								<option>Zirakpur</option>
								<option>Panchkula</option>
								<option>Other</option>
							</select>
						</label>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>Property Type</span>
							<select name="propertyType" required style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem', background: 'white' }}>
								<option value="">Choose your option</option>
								<option>Apartment</option>
								<option>Villa</option>
								<option>Plot</option>
								<option>Office</option>
								<option>Retail</option>
							</select>
						</label>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>BHK</span>
							<select name="bhk" style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem', background: 'white' }}>
								<option value="">(only for Apartment/Villa)</option>
								<option>1</option>
								<option>2</option>
								<option>3</option>
								<option>4</option>
								<option>Studio</option>
							</select>
						</label>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>Purpose</span>
							<select name="purpose" required style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem', background: 'white' }}>
								<option value="">Choose your option</option>
								<option>Buy</option>
								<option>Rent</option>
							</select>
						</label>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>Budget Min</span>
							<input name="budgetMin" type="number" min={0} style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem' }} />
						</label>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>Budget Max</span>
							<input name="budgetMax" type="number" min={0} style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem' }} />
						</label>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>Timeline</span>
							<select name="timeline" required style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem', background: 'white' }}>
								<option value="">Choose your option</option>
								<option>0-3m</option>
								<option>3-6m</option>
								<option>>6m</option>
								<option>Exploring</option>
							</select>
						</label>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>Source</span>
							<select name="source" required style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem', background: 'white' }}>
								<option value="">Choose your option</option>
								<option>Website</option>
								<option>Referral</option>
								<option>Walk-in</option>
								<option>Call</option>
								<option>Other</option>
							</select>
						</label>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>Status</span>
							<select name="status" defaultValue="New" style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem', background: 'white' }}>
								<option value="">Choose your option</option>
								<option>New</option>
								<option>Qualified</option>
								<option>Contacted</option>
								<option>Visited</option>
								<option>Negotiation</option>
								<option>Converted</option>
								<option>Dropped</option>
							</select>
						</label>
						<label style={{ gridColumn: '1 / -1', display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>Notes</span>
							<textarea name="notes" maxLength={1000} rows={4} style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem', resize: 'vertical' }} />
						</label>
						<label style={{ display: 'grid', gap: 6 }}>
							<span style={{ color: '#374151', fontWeight: 600, fontSize: '0.95rem' }}>Tags (comma separated)</span>
							<input name="tags" style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', fontSize: '1rem' }} />
						</label>
						<div style={{ gridColumn: '1 / -1', display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
							<button type="submit" style={{
								padding: '12px 22px',
								background: 'linear-gradient(135deg, #22c55e, #16a34a)',
								color: 'white',
								border: 'none',
								borderRadius: 10,
								fontWeight: 700,
								fontSize: '1rem',
								cursor: 'pointer',
								boxShadow: '0 10px 20px rgba(22, 163, 74, 0.35)'
							}}>Create Lead</button>
							<Link href="/buyers" style={{
								padding: '12px 22px',
								background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
								color: 'white',
								borderRadius: 10,
								textDecoration: 'none',
								fontWeight: 700,
								boxShadow: '0 10px 20px rgba(59, 130, 246, 0.35)'
							}}>Cancel</Link>
						</div>
					</form>
				</div>

				{/* Recent Leads Section */}
				<div style={{
					background: 'rgba(255,255,255,0.9)',
					borderRadius: 16,
					border: '1px solid rgba(0,0,0,0.06)',
					boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
					padding: 20
				}}>
					<h3 style={{ marginTop: 0, marginBottom: 16 }}>All Leads ({recentLeads.length})</h3>
					<div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
						<Link href="/buyers" style={{ padding: '8px 14px', backgroundColor: '#0ea5e9', color: 'white', borderRadius: 8, textDecoration: 'none' }}>View All Leads</Link>
						<Link href="/buyers/import" style={{ padding: '8px 14px', backgroundColor: '#a855f7', color: 'white', borderRadius: 8, textDecoration: 'none' }}>Import CSV</Link>
						<a href="/buyers/export" target="_blank" style={{ padding: '8px 14px', backgroundColor: '#22c55e', color: 'white', borderRadius: 8, textDecoration: 'none' }}>Export CSV</a>
					</div>
					{recentLeads.length > 0 ? (
						<div style={{ overflow: 'auto' }}>
							<table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #eee', backgroundColor: 'white' }}>
								<thead>
									<tr style={{ backgroundColor: '#f8fafc' }}>
										<th style={{ padding: 10, borderBottom: '1px solid #eee', textAlign: 'left' }}>Name</th>
										<th style={{ padding: 10, borderBottom: '1px solid #eee', textAlign: 'left' }}>Phone</th>
										<th style={{ padding: 10, borderBottom: '1px solid #eee', textAlign: 'left' }}>City</th>
										<th style={{ padding: 10, borderBottom: '1px solid #eee', textAlign: 'left' }}>Property</th>
										<th style={{ padding: 10, borderBottom: '1px solid #eee', textAlign: 'left' }}>Budget</th>
										<th style={{ padding: 10, borderBottom: '1px solid #eee', textAlign: 'left' }}>Status</th>
										<th style={{ padding: 10, borderBottom: '1px solid #eee', textAlign: 'left' }}>Created By</th>
										<th style={{ padding: 10, borderBottom: '1px solid #eee', textAlign: 'left' }}>Updated</th>
										<th style={{ padding: 10, borderBottom: '1px solid #eee', textAlign: 'left' }}>Actions</th>
									</tr>
								</thead>
								<tbody>
									{recentLeads.map(lead => (
										<tr key={lead.id}>
											<td style={{ padding: 10, borderBottom: '1px solid #f1f5f9' }}>{lead.fullName}</td>
											<td style={{ padding: 10, borderBottom: '1px solid #f1f5f9' }}>{lead.phone}</td>
											<td style={{ padding: 10, borderBottom: '1px solid #f1f5f9' }}>{lead.city}</td>
											<td style={{ padding: 10, borderBottom: '1px solid #f1f5f9' }}>{lead.propertyType}{lead.bhk ? ` ${lead.bhk}` : ''}</td>
											<td style={{ padding: 10, borderBottom: '1px solid #f1f5f9' }}>{lead.budgetMin && lead.budgetMax ? `${lead.budgetMin}-${lead.budgetMax}` : lead.budgetMin || lead.budgetMax || '-'}</td>
											<td style={{ padding: 10, borderBottom: '1px solid #f1f5f9' }}>{lead.status}</td>
											<td style={{ padding: 10, borderBottom: '1px solid #f1f5f9' }}>{lead.ownerId}</td>
											<td style={{ padding: 10, borderBottom: '1px solid #f1f5f9' }}>{new Date(lead.updatedAt * 1000).toLocaleDateString()}</td>
											<td style={{ padding: 10, borderBottom: '1px solid #f1f5f9' }}>
												<Link href={`/buyers/${lead.id}`} style={{ marginRight: 8, color: '#2563eb', textDecoration: 'none', fontWeight: 600 }}>View</Link>
												<Link href={`/buyers/${lead.id}/edit`} style={{ color: '#16a34a', textDecoration: 'none', fontWeight: 600 }}>Edit</Link>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					) : (
						<div style={{ padding: 16, textAlign: 'center', backgroundColor: '#f9f9f9', border: '1px solid #ddd', borderRadius: 8 }}>
							<p>No leads created yet. Create your first lead above!</p>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}

