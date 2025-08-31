import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "PFP",
	description: "Ultra-flash Football Prediction Platform",
};

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const settings = await prisma.siteSettings.findUnique({ where: { id: "site" } });
	const primary = settings?.primaryColor ?? "#00e5ff";
	const secondary = settings?.secondaryColor ?? "#7c4dff";
	const accent = settings?.accentColor ?? "#00ff9d";
	const siteName = settings?.siteName ?? "PFP";
	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--bg)] text-[var(--fg)]`}
				style={{
					// Inject theme variables from settings
					['--primary' as any]: primary,
					['--secondary' as any]: secondary,
					['--accent' as any]: accent,
				}}
			>
				<div className="min-h-screen bg-[radial-gradient(1200px_600px_at_50%_-20%,rgba(0,229,255,0.15),transparent),radial-gradient(1000px_500px_at_80%_10%,rgba(124,77,255,0.12),transparent)]">
					<header className="sticky top-0 z-40 backdrop-blur border-b border-white/10 bg-black/30 after:content-[''] after:absolute after:inset-x-0 after:bottom-[-2px] after:h-px after:bg-[var(--primary)]/30">
						<nav className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-4">
							<Link href="/" className="font-semibold tracking-wide text-[var(--primary)]">{siteName}</Link>
							<div className="ml-auto flex items-center gap-4 text-sm">
								<Link href="/fixtures" className="hover:text-[var(--primary)]">Fixtures</Link>
								<Link href="/rules" className="hover:text-[var(--primary)]">Rules</Link>
								<Link href="/request-to-join" className="hover:text-[var(--primary)]">Request to Join</Link>
								<Link href="/admin" className="hover:text-[var(--primary)]">Admin</Link>
								<Link href="/auth/signin" className="hover:text-[var(--primary)]">Sign In</Link>
							</div>
						</nav>
					</header>
					<main className="max-w-6xl mx-auto px-4 py-6">
						{children}
					</main>
				</div>
			</body>
		</html>
	);
}
