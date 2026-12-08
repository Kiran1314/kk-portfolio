import "./globals.css";
import { Sora } from "next/font/google";
const sora = Sora({ subsets: ["latin"], display: "swap" });

export const metadata = {
  title: "Kiran Krishnan | Senior Full-Stack MERN & Next.js Developer",
  description: "Senior Full-Stack MERN developer with 8+ years building scalable web apps and CMS platforms. Experienced in SEO, keyword research, competitor analysis, SE Ranking, and digital marketing.",
  keywords: ["MERN", "Next.js", "React", "Node.js", "Full-Stack Developer", "SEO", "Keyword Research", "Competitor Analysis", "SE Ranking", "Digital Marketing", "Goa", "Dubai"],
  openGraph: { title: "Kiran Krishnan: Senior Full-Stack MERN Developer", type: "website" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en"><body className={sora.className}>{children}</body></html>
  );
}
