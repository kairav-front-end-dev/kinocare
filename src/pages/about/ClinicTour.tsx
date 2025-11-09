import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Helmet } from "react-helmet";

const clinicImages = [
  {
    title: "Reception Area",
    description: "Our welcoming reception where your journey begins",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
  },
  {
    title: "Treatment Rooms",
    description: "Private, comfortable spaces for one-on-one therapy",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
  },
  {
    title: "Exercise Area",
    description: "Fully equipped gym for rehabilitation exercises",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
  },
  {
    title: "Manual Therapy Suite",
    description: "Specialized rooms for hands-on treatment techniques",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop",
  },
  {
    title: "Pediatric Area",
    description: "Child-friendly space with specialized equipment",
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&h=600&fit=crop",
  },
  {
    title: "Waiting Lounge",
    description: "Comfortable seating area with complimentary refreshments",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
  },
];

export default function ClinicTour() {
  return (
    <>
      <Helmet>
        <title>Clinic Tour | Kinocare Physiotherapy</title>
        <meta
          name="description"
          content="Take a virtual tour of our modern, fully-equipped physiotherapy clinic. See our treatment rooms, exercise areas, and patient facilities."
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
                  Clinic <span className="text-primary">Tour</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  Experience our state-of-the-art facility designed with your comfort and recovery in mind.
                </p>
              </div>
            </div>
          </section>

          {/* Virtual Tour */}
          <section className="py-12 md:py-16">
            <div className="container">
              <div className="space-y-12">
                {clinicImages.map((item, index) => (
                  <div
                    key={item.title}
                    className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                      index % 2 === 1 ? "lg:grid-flow-dense" : ""
                    }`}
                  >
                    <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                      <div className="space-y-4">
                        <h2 className="text-2xl md:text-3xl font-bold">{item.title}</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="rounded-2xl shadow-elevated w-full"
                        loading="lazy"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-12 md:py-16 bg-muted">
            <div className="container">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
                  Facility <span className="text-primary">Features</span>
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <h3 className="font-semibold mb-2">Accessibility</h3>
                    <p className="text-sm text-muted-foreground">
                      Wheelchair accessible with ground-level entry, wide doorways, and accessible washrooms.
                    </p>
                  </div>
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <h3 className="font-semibold mb-2">Modern Equipment</h3>
                    <p className="text-sm text-muted-foreground">
                      State-of-the-art treatment tools and exercise equipment for optimal outcomes.
                    </p>
                  </div>
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <h3 className="font-semibold mb-2">Private Treatment Rooms</h3>
                    <p className="text-sm text-muted-foreground">
                      Comfortable, private spaces ensuring confidentiality and focused care.
                    </p>
                  </div>
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <h3 className="font-semibold mb-2">Parking & Transit</h3>
                    <p className="text-sm text-muted-foreground">
                      Free parking on-site and convenient public transit access.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-12 md:py-16">
            <div className="container">
              <div className="max-w-2xl mx-auto text-center space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold">
                  Experience Our Clinic Firsthand
                </h2>
                <p className="text-muted-foreground">
                  Schedule a visit to see our facility and meet our team in person.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href="/booking" className="inline-block">
                    <button className="bg-secondary hover:bg-secondary-hover text-white px-6 py-3 rounded-lg font-medium">
                      Book a Tour
                    </button>
                  </a>
                  <a href="/contact" className="inline-block">
                    <button className="border border-border hover:bg-accent px-6 py-3 rounded-lg font-medium">
                      Contact Us
                    </button>
                  </a>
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
