import "./globals.css";


export const metadata = {
title: "Product List",
description: "Frontend Screening Task",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body className="bg-linear-65 from-red-400 to-red-950 bg-fixed">{children}</body>
</html>
);
}