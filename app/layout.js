import "./globals.css";

export const metadata = {
  title: "Fathir — Information Systems",
  description: "Portfolio of Fathir, an Information Systems student and web developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
