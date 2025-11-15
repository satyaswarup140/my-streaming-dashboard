import "./globals.css";
import { ReactNode } from "react";
import Header from "./components/Header";


export const metadata = {
title: "My Streaming Dashboard",
description: "A simple streaming service dashboard built with Next.js 14",
};


export default function RootLayout({ children }: { children: ReactNode }) {
return (
<html lang="en">
<body className="bg-gray-900 text-white min-h-screen">
<Header />
<main className="p-4 md:p-8">{children}</main>
</body>
</html>
);
}
