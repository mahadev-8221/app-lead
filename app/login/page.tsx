import { loginWithEmail, logout, getCurrentUser } from "@/src/auth/session";
import { redirect } from "next/navigation";

export default async function LoginPage() {
	const user = await getCurrentUser();
	
	if (user) {
		redirect('/');
	}

	return (
		<div style={{ display: 'grid', gap: 12, maxWidth: 400, margin: '0 auto' }}>
			<h2>Sign In</h2>
			<form action={loginWithEmail} style={{ display: 'grid', gap: 12 }}>
				<div>
					<label htmlFor="email" style={{ display: 'block', marginBottom: 4 }}>Email:</label>
					<input 
						type="email" 
						id="email" 
						name="email" 
						required 
						style={{ width: '100%', padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
					/>
				</div>
				<button type="submit" style={{ padding: 12, backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
					Sign In
				</button>
			</form>
		</div>
	);
}


