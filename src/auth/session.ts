"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type SessionUser = { id: string; name: string; email: string } | null;

const COOKIE_NAME = "demo_user";

export async function getCurrentUser(): Promise<SessionUser> {
	const cookieStore = await cookies();
	const v = cookieStore.get(COOKIE_NAME)?.value;
	if (!v) return null;
	try {
		const parsed = JSON.parse(v);
		if (typeof parsed?.id === "string") return parsed as SessionUser;
		return null;
	} catch {
		return null;
	}
}

export async function loginWithEmail(formData: FormData): Promise<void> {
	const email = (formData.get("email") as string)?.toLowerCase();
	if (!email) return;
	
	// Stable ID derived from email
	const id = email;
	const name = email.split('@')[0];
	
	const cookieStore = await cookies();
	cookieStore.set({ 
		name: COOKIE_NAME, 
		value: JSON.stringify({ id, name, email }), 
		httpOnly: true, 
		path: "/" 
	});
	
	redirect('/');
}

export async function loginDemo(): Promise<void> {
	const cookieStore = await cookies();
	cookieStore.set({ name: COOKIE_NAME, value: JSON.stringify({ id: "demo@example.com", name: "Demo User", email: "demo@example.com" }), httpOnly: true, path: "/" });
}

export async function logout(): Promise<void> {
	const cookieStore = await cookies();
	cookieStore.delete(COOKIE_NAME);
	redirect('/login');
}


