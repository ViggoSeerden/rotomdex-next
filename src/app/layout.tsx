import MenuMobile from "@/components/navigation/menuMobile";
import "../styles/rotom.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="rotom">
      <head>
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined"
          rel="stylesheet"
        ></link>
      </head>
      <body className="bg-dex-background">
        <div className="overflow-y-scroll overflow-x-hidden h-[100vh]">
          {children}
        </div>
      </body>
    </html>
  );
}
