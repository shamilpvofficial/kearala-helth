import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
const heading = localFont({ src: "./fonts/portal-sans.woff2", variable: "--font-heading", display: "swap", weight: "100 900" });
const body = localFont({ src: "./fonts/portal-sans.woff2", variable: "--font-body", display: "swap", weight: "100 900" });
export const metadata: Metadata = { title:"Kerala Health Portal | Health for every Keralite", description:"Health and family welfare services, public health updates and care near you from the Government of Kerala.", openGraph:{title:"Kerala Health Portal",description:"Health services for every Keralite.",type:"website",locale:"en_IN"}, icons:{icon:"/favicon.svg"} };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body className={`${heading.variable} ${body.variable}`}>{children}</body></html>; }
