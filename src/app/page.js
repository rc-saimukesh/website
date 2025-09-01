// app/page.tsx (for Next.js 13+ App Router)
// or pages/index.tsx if you are using the Pages Router
import About from "./components/AboutUs";
import AboutUs from "./components/AboutUs";
import Hero from "./components/Hero";
import Services from "./components/Services";

export default function Home() {
  return (
    <main className="bg-gray-100 text-gray-900">
      {/* Navbar */}
      {/* Hero Section */}
      <Hero/>
      <AboutUs/>
      <Services/>
    </main>
  );
}
