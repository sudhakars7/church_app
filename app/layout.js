import "./globals.css";
import Header from "@/church/components/Header";
import Footer from "@/church/components/Footer";

export const metadata = {
  title: "Church | Worship and Word",
  description: "Daily Bible, Songs, and Stories in One Place",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-emerald-50 text-gray-900 flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
