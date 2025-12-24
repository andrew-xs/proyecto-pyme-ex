import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CumplePyme",
  description: "Cumplimiento municipal y regulatorio para pymes"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <div className="app-shell">
          <header className="app-header">
            <div className="brand">CumplePyme</div>
            <nav className="nav">
              <a href="/dashboard">Dashboard</a>
              <a href="/locals/new">Nuevo local</a>
            </nav>
          </header>
          <main className="app-main">{children}</main>
        </div>
      </body>
    </html>
  );
}
