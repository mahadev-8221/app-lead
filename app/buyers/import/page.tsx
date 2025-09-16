import { importCsv } from "./actions";

export default function ImportPage() {
	return (
		<div style={{
			minHeight: '100vh',
			background: 'linear-gradient(135deg, #60a5fa 0%, #a855f7 100%)',
			padding: '40px 20px'
		}}>
			<div style={{ maxWidth: 900, margin: '0 auto' }}>
				<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
					<h2 style={{
						margin: 0,
						fontSize: '2.2rem',
						fontWeight: 800,
						background: 'linear-gradient(45deg, #fff, #e0e7ff)',
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent',
						backgroundClip: 'text'
					}}>Import Leads from CSV</h2>
					<a href="/buyers" style={{
						padding: '10px 18px',
						backgroundColor: 'rgba(255,255,255,0.2)',
						border: '1px solid rgba(255,255,255,0.35)',
						borderRadius: 10,
						color: 'white',
						textDecoration: 'none',
						fontWeight: 600
					}}>← Back to Leads</a>
				</div>

				<div style={{
					background: 'rgba(255,255,255,0.92)',
					borderRadius: 16,
					border: '1px solid rgba(0,0,0,0.06)',
					boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
					padding: 24,
					marginBottom: 28
				}}>
					<form action={importCsv} encType="multipart/form-data" style={{ display: 'grid', gap: 16 }}>
						<label style={{ display: 'grid', gap: 8 }}>
							<span style={{ color: '#374151', fontWeight: 700 }}>CSV File</span>
							<input name="file" type="file" accept=".csv" required style={{ padding: 12, borderRadius: 10, border: '1px solid #d1d5db', background: 'white' }} />
						</label>
						<div style={{ display: 'grid', gap: 6, background: '#f8fafc', border: '1px solid #e5e7eb', borderRadius: 12, padding: 16 }}>
							<span style={{ fontWeight: 700, color: '#111827' }}>Expected header (exact order):</span>
							<code style={{ display: 'block', color: '#1f2937' }}>fullName,email,phone,city,propertyType,bhk,purpose,budgetMin,budgetMax,timeline,source,notes,tags,status</code>
							<span style={{ color: '#6b7280' }}>Notes:</span>
							<ul style={{ margin: 0, paddingLeft: 18, color: '#374151' }}>
								<li>Phone must be 10–15 digits. Use digits only.</li>
								<li>For Apartment/Villa, BHK is required. Leave empty for others.</li>
								<li>budgetMax must be ≥ budgetMin when both present.</li>
								<li>tags can be comma-separated (e.g., premium,hot).</li>
							</ul>
						</div>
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
						}}>Import CSV</button>
					</form>
				</div>

				<div style={{
					background: 'rgba(255,255,255,0.9)',
					borderRadius: 16,
					border: '1px solid rgba(0,0,0,0.06)',
					boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
					padding: 20
				}}>
					<h3 style={{ marginTop: 0, marginBottom: 12 }}>Sample</h3>
					<pre style={{ background: '#f3f4f6', padding: 12, borderRadius: 12, overflow: 'auto' }}>{`fullName,email,phone,city,propertyType,bhk,purpose,budgetMin,budgetMax,timeline,source,notes,tags,status
John Doe,john@example.com,9876543210,Chandigarh,Apartment,2,Buy,5000000,8000000,3-6m,Website,Interested in 2BHK,premium,New
Jane Roe,,9998887777,Mohali,Plot,,Rent,,,>6m,Referral,,hot,Qualified`}</pre>
				</div>
			</div>
		</div>
	);
}










