import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Helmet } from "react-helmet";
import { CheckCircle2 } from "lucide-react";

export default function OurStory() {
  return (
    <>
      <Helmet>
        <title>Our Story | Kinocare Physiotherapy</title>
        <meta
          name="description"
          content="Learn about Kinocare Physiotherapy's journey, mission, and commitment to providing exceptional patient care and recovery services."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Hero Section */}
          <section className="py-12 md:py-20 bg-gradient-to-br from-background to-muted">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  Our <span className="text-primary">Story</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  A journey of passion, dedication, and unwavering commitment to helping people move better and live healthier lives.
                </p>
              </div>
            </div>
          </section>

          {/* Story Content */}
          <section className="py-12 md:py-16">
            <div className="container">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16">
                <div>
                  <img
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop"
                    alt="Modern physiotherapy clinic environment"
                    className="rounded-2xl shadow-elevated w-full"
                    loading="lazy"
                  />
                </div>
                <div className="space-y-4">
                  <h2 className="text-2xl md:text-3xl font-bold">Founded on Excellence</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Kinocare Physiotherapy was founded in 2008 with a simple yet powerful mission: to provide evidence-based, personalized care that helps people regain their mobility, reduce pain, and return to the activities they love.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    What started as a small clinic with a handful of dedicated therapists has grown into a comprehensive physiotherapy center, serving hundreds of patients each year. Our success is built on a foundation of clinical excellence, compassionate care, and a genuine commitment to our patients' wellbeing.
                  </p>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16">
                <div className="space-y-4 order-2 lg:order-1">
                  <h2 className="text-2xl md:text-3xl font-bold">Our Mission</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We believe that everyone deserves access to high-quality physiotherapy care. Our mission is to empower our patients through education, personalized treatment plans, and ongoing support throughout their recovery journey.
                  </p>
                  <div className="space-y-3 pt-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold">Patient-Centered Care</div>
                        <div className="text-sm text-muted-foreground">Every treatment plan is tailored to your unique needs and goals</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold">Evidence-Based Practice</div>
                        <div className="text-sm text-muted-foreground">We use the latest research to inform our treatment approaches</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold">Continuous Improvement</div>
                        <div className="text-sm text-muted-foreground">Our team regularly updates skills through professional development</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <img
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop"
                    alt="Physiotherapist working with patient"
                    className="rounded-2xl shadow-elevated w-full"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="bg-muted rounded-2xl p-8 md:p-12">
                <div className="max-w-3xl mx-auto text-center space-y-4">
                  <h2 className="text-2xl md:text-3xl font-bold">Our Values</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Everything we do is guided by our core values: compassion, integrity, excellence, and innovation. These principles shape how we interact with patients, how we approach treatment, and how we continue to grow as a clinic.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
