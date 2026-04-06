import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans({
	variable: "--font-plex",
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
	title: "Nutri Plan · 14:10 IF",
	description:
		"Two-week rotating nutrition plan with 14:10 intermittent fasting for Gio & Zefyra.",
};

export const viewport: Viewport = {
	themeColor: "#080b12",
	width: "device-width",
	initialScale: 1,
	maximumScale: 1,
	viewportFit: "cover",
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" className={`${plex.variable} h-full antialiased dark`}>
			<body className="min-h-full bg-background text-foreground font-sans">
				{children}
			</body>
		</html>
	);
}
