import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser, logout } from "@/src/auth/session";

export const metadata: Metadata = { title: "Buyers", description: "Leads manager" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
	const user = await getCurrentUser();
	return (
		<html lang="en">
			<body style={{ fontFamily: 'system-ui, sans-serif', margin: 0 }}>
				{children}
			</body>
		</html>
	);
}
