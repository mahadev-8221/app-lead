import Link from "next/link";
import { getCurrentUser, logout } from "@/src/auth/session";

export default async function Home() {
	const user = await getCurrentUser();
	
	if (!user) {
		return (
			<div style={{ 
				display: 'flex', 
				justifyContent: 'center', 
				alignItems: 'center', 
				minHeight: '60vh',
				flexDirection: 'column',
				gap: '20px'
			}}>
				<h1 style={{ color: '#333', margin: 0 }}>Please sign in to access the Buyer Lead Intake system</h1>
				<Link href="/login" style={{
					padding: '12px 24px',
					backgroundColor: '#0070f3',
					color: 'white',
					textDecoration: 'none',
					borderRadius: '8px',
					fontWeight: 'bold'
				}}>
					Sign In
				</Link>
			</div>
		);
	}

	return (
		<div style={{ 
			background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
			minHeight: '100vh',
			padding: '0',
			color: 'white'
		}}>
			{/* Header */}
			<header style={{ 
				background: 'rgba(255, 255, 255, 0.1)',
				backdropFilter: 'blur(20px)',
				borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
				padding: '20px 40px',
				position: 'sticky',
				top: 0,
				zIndex: 100
			}}>
				<div style={{ 
					display: 'flex', 
					justifyContent: 'space-between', 
					alignItems: 'center',
					maxWidth: '1200px',
					margin: '0 auto'
				}}>
					<div>
						<h1 style={{ 
							margin: 0, 
							fontSize: '2.2rem', 
							fontWeight: 'bold',
							background: 'linear-gradient(45deg, #fff, #e0e7ff)',
							WebkitBackgroundClip: 'text',
							WebkitTextFillColor: 'transparent',
							backgroundClip: 'text'
						}}>
							🏠 Buyer Lead Intake
						</h1>
						<p style={{ margin: '5px 0 0 0', fontSize: '1rem', opacity: 0.8 }}>
							Real Estate Lead Management System
						</p>
					</div>
					<div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
						<div style={{ 
							display: 'flex', 
							alignItems: 'center', 
							gap: '15px',
							backgroundColor: 'rgba(255, 255, 255, 0.15)',
							padding: '12px 20px',
							borderRadius: '25px',
							border: '1px solid rgba(255, 255, 255, 0.2)'
						}}>
							<span style={{ fontSize: '1.2rem' }}>👤</span>
							<span style={{ fontSize: '0.95rem', fontWeight: '500' }}>
								{user.email}
							</span>
						</div>
						<form action={logout}>
							<button type="submit" style={{
								padding: '12px 24px',
								backgroundColor: 'rgba(255, 255, 255, 0.2)',
								color: 'white',
								border: '1px solid rgba(255, 255, 255, 0.3)',
								borderRadius: '25px',
								cursor: 'pointer',
								fontWeight: '600',
								fontSize: '0.9rem',
								transition: 'all 0.3s ease',
								display: 'flex',
								alignItems: 'center',
								gap: '8px'
							}}>
								🚪 Logout
							</button>
						</form>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main style={{ padding: '60px 40px' }}>
				<div style={{ 
					textAlign: 'center',
					marginBottom: '50px'
				}}>
					<h2 style={{ 
						fontSize: '3rem', 
						fontWeight: 'bold', 
						margin: '0 0 20px 0',
						background: 'linear-gradient(45deg, #fff, #e0e7ff)',
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent',
						backgroundClip: 'text'
					}}>
						Welcome to Your Dashboard
					</h2>
					<p style={{ 
						fontSize: '1.3rem', 
						opacity: 0.9, 
						margin: 0,
						maxWidth: '600px',
						margin: '0 auto'
					}}>
						Manage your real estate leads efficiently with our comprehensive lead management system
					</p>
				</div>

				<div style={{ 
					display: 'grid', 
					gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
					gap: '30px',
					maxWidth: '1200px',
					margin: '0 auto'
				}}>
				{/* View Leads Card */}
				<Link href="/buyers" style={{ textDecoration: 'none' }}>
					<div style={{
						background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))',
						padding: '40px 30px',
						borderRadius: '25px',
						textAlign: 'center',
						backdropFilter: 'blur(15px)',
						border: '1px solid rgba(255, 255, 255, 0.3)',
						transition: 'all 0.4s ease',
						cursor: 'pointer',
						boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
						position: 'relative',
						overflow: 'hidden'
					}}>
						<div style={{ 
							fontSize: '5rem', 
							marginBottom: '25px',
							filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2))'
						}}>📊</div>
						<h2 style={{ 
							margin: '0 0 20px 0', 
							fontSize: '2rem',
							fontWeight: 'bold',
							background: 'linear-gradient(45deg, #fff, #e0e7ff)',
							WebkitBackgroundClip: 'text',
							WebkitTextFillColor: 'transparent',
							backgroundClip: 'text'
						}}>View Leads</h2>
						<p style={{ 
							margin: 0, 
							opacity: 0.9, 
							fontSize: '1.1rem',
							lineHeight: '1.6'
						}}>
							Browse and manage all your real estate leads with advanced filtering options
						</p>
						<div style={{
							position: 'absolute',
							top: '20px',
							right: '20px',
							width: '60px',
							height: '60px',
							background: 'rgba(255, 255, 255, 0.1)',
							borderRadius: '50%',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: '1.5rem'
						}}>→</div>
					</div>
				</Link>

				{/* Create Lead Card */}
				<Link href="/buyers/new" style={{ textDecoration: 'none' }}>
					<div style={{
						background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))',
						padding: '40px 30px',
						borderRadius: '25px',
						textAlign: 'center',
						backdropFilter: 'blur(15px)',
						border: '1px solid rgba(255, 255, 255, 0.3)',
						transition: 'all 0.4s ease',
						cursor: 'pointer',
						boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
						position: 'relative',
						overflow: 'hidden'
					}}>
						<div style={{ 
							fontSize: '5rem', 
							marginBottom: '25px',
							filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2))'
						}}>➕</div>
						<h2 style={{ 
							margin: '0 0 20px 0', 
							fontSize: '2rem',
							fontWeight: 'bold',
							background: 'linear-gradient(45deg, #fff, #e0e7ff)',
							WebkitBackgroundClip: 'text',
							WebkitTextFillColor: 'transparent',
							backgroundClip: 'text'
						}}>Create Lead</h2>
						<p style={{ 
							margin: 0, 
							opacity: 0.9, 
							fontSize: '1.1rem',
							lineHeight: '1.6'
						}}>
							Add new potential buyers and capture their property requirements
						</p>
						<div style={{
							position: 'absolute',
							top: '20px',
							right: '20px',
							width: '60px',
							height: '60px',
							background: 'rgba(255, 255, 255, 0.1)',
							borderRadius: '50%',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: '1.5rem'
						}}>→</div>
					</div>
				</Link>

				{/* Import CSV Card */}
				<Link href="/buyers/import" style={{ textDecoration: 'none' }}>
					<div style={{
						background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))',
						padding: '40px 30px',
						borderRadius: '25px',
						textAlign: 'center',
						backdropFilter: 'blur(15px)',
						border: '1px solid rgba(255, 255, 255, 0.3)',
						transition: 'all 0.4s ease',
						cursor: 'pointer',
						boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
						position: 'relative',
						overflow: 'hidden'
					}}>
						<div style={{ 
							fontSize: '5rem', 
							marginBottom: '25px',
							filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2))'
						}}>📥</div>
						<h2 style={{ 
							margin: '0 0 20px 0', 
							fontSize: '2rem',
							fontWeight: 'bold',
							background: 'linear-gradient(45deg, #fff, #e0e7ff)',
							WebkitBackgroundClip: 'text',
							WebkitTextFillColor: 'transparent',
							backgroundClip: 'text'
						}}>Import CSV</h2>
						<p style={{ 
							margin: 0, 
							opacity: 0.9, 
							fontSize: '1.1rem',
							lineHeight: '1.6'
						}}>
							Bulk import leads from CSV files to quickly populate your database
						</p>
						<div style={{
							position: 'absolute',
							top: '20px',
							right: '20px',
							width: '60px',
							height: '60px',
							background: 'rgba(255, 255, 255, 0.1)',
							borderRadius: '50%',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: '1.5rem'
						}}>→</div>
					</div>
				</Link>

				{/* Export CSV Card */}
				<a href="/buyers/export" target="_blank" style={{ textDecoration: 'none' }}>
					<div style={{
						background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))',
						padding: '40px 30px',
						borderRadius: '25px',
						textAlign: 'center',
						backdropFilter: 'blur(15px)',
						border: '1px solid rgba(255, 255, 255, 0.3)',
						transition: 'all 0.4s ease',
						cursor: 'pointer',
						boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
						position: 'relative',
						overflow: 'hidden'
					}}>
						<div style={{ 
							fontSize: '5rem', 
							marginBottom: '25px',
							filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2))'
						}}>📤</div>
						<h2 style={{ 
							margin: '0 0 20px 0', 
							fontSize: '2rem',
							fontWeight: 'bold',
							background: 'linear-gradient(45deg, #fff, #e0e7ff)',
							WebkitBackgroundClip: 'text',
							WebkitTextFillColor: 'transparent',
							backgroundClip: 'text'
						}}>Export CSV</h2>
						<p style={{ 
							margin: 0, 
							opacity: 0.9, 
							fontSize: '1.1rem',
							lineHeight: '1.6'
						}}>
							Download all your leads data in CSV format for external analysis
						</p>
						<div style={{
							position: 'absolute',
							top: '20px',
							right: '20px',
							width: '60px',
							height: '60px',
							background: 'rgba(255, 255, 255, 0.1)',
							borderRadius: '50%',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: '1.5rem'
						}}>→</div>
					</div>
				</a>
				</div>

				{/* Footer */}
				<div style={{ 
					textAlign: 'center', 
					marginTop: '80px',
					opacity: 0.8
				}}>
					<p style={{ margin: 0, fontSize: '1rem' }}>
						🚀 Built with Next.js • Real Estate Lead Management System
					</p>
			</div>
			</main>
		</div>
	);
}
