import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Helmet } from "react-helmet";

const teamMembers = [
  {
    name: "Dr. Sarah Smith",
    role: "Lead Physiotherapist & Clinic Director",
    credentials: "PT, DPT, OCS",
    specialties: "Sports Injuries, Manual Therapy",
    bio: "With over 15 years of experience, Dr. Smith specializes in sports injury rehabilitation and has worked with professional athletes across multiple disciplines.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Michael Johnson",
    role: "Senior Physiotherapist",
    credentials: "PT, DPT, CSCS",
    specialties: "Exercise Therapy, Strength & Conditioning",
    bio: "Dr. Johnson brings expertise in exercise prescription and strength training, helping patients build resilience and prevent future injuries.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Emily Williams",
    role: "Physiotherapist",
    credentials: "PT, DPT, WCS",
    specialties: "Women's Health, Pelvic Floor",
    bio: "Specializing in women's health physiotherapy, Dr. Williams provides compassionate care for pre/postnatal and pelvic health conditions.",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. James Brown",
    role: "Physiotherapist",
    credentials: "PT, DPT, GCS",
    specialties: "Geriatric Care, Balance & Mobility",
    bio: "Dr. Brown focuses on helping older adults maintain independence through targeted balance training and mobility interventions.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Lisa Chen",
    role: "Pediatric Physiotherapist",
    credentials: "PT, DPT, PCS",
    specialties: "Pediatric Development, Neurological Conditions",
    bio: "With a passion for working with children, Dr. Chen helps young patients reach their developmental milestones and overcome physical challenges.",
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Robert Martinez",
    role: "Physiotherapist",
    credentials: "PT, DPT, CMPT",
    specialties: "Dry Needling, Manual Therapy",
    bio: "Dr. Martinez is certified in advanced manual therapy techniques and dry needling, providing effective pain relief and functional restoration.",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop",
  },
];

export default function Team() {
  return (
    <>
      <Helmet>
        <title>Our Team | Kinocare Physiotherapy</title>
        <meta
          name="description"
          content="Meet our experienced team of physiotherapists. Each member brings specialized expertise to help you achieve your recovery goals."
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
                  Meet Our <span className="text-primary">Team</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  Our dedicated team of expert physiotherapists is here to guide you on your journey to recovery and optimal health.
                </p>
              </div>
            </div>
          </section>

          {/* Team Grid */}
          <section className="py-12 md:py-16">
            <div className="container">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {teamMembers.map((member) => (
                  <Card key={member.name} className="overflow-hidden hover:shadow-card transition-shadow">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                      <div className="text-sm text-primary font-medium mb-1">
                        {member.credentials}
                      </div>
                      <div className="text-sm text-muted-foreground font-medium mb-3">
                        {member.role}
                      </div>
                      <div className="text-sm font-semibold mb-2">
                        Specialties: <span className="font-normal text-muted-foreground">{member.specialties}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {member.bio}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-12 md:py-16 bg-muted">
            <div className="container">
              <div className="max-w-2xl mx-auto text-center space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold">
                  Ready to Start Your Recovery Journey?
                </h2>
                <p className="text-muted-foreground">
                  Our team is here to help you achieve your health and wellness goals.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href="/booking" className="inline-block">
                    <button className="bg-secondary hover:bg-secondary-hover text-white px-6 py-3 rounded-lg font-medium">
                      Book an Appointment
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
