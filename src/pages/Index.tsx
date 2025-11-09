import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactSection } from "@/components/home/ContactSection";
import { Helmet } from "react-helmet";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Kinocare Physiotherapy | Expert Physical Therapy & Rehabilitation</title>
        <meta
          name="description"
          content="Expert physiotherapy services in your area. Specialized care for sports injuries, chronic pain, pediatric, geriatric, and women's health. Book your assessment today."
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            "name": "Kinocare Physiotherapy",
            "image": "/og-image.jpg",
            "description": "Expert physiotherapy care with personalized treatment plans",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Neminath Society, 10, opposite pinakin society, near shantivan",
              "addressLocality": "Ahmedabad",
              "addressRegion": "Gujarat",
              "postalCode": "380007",
              "addressCountry": "IN"
            },
            "telephone": "+919986274264",
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "08:00",
                "closes": "19:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Saturday",
                "opens": "09:00",
                "closes": "17:00"
              }
            ],
            "priceRange": "$$"
          })}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col overflow-x-hidden w-full">
        <Header />
        <main id="main-content" className="flex-1 w-full">
          <Hero />
          <ServicesGrid />
          <Testimonials />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
