import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Helmet } from "react-helmet";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });

    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Kinocare Physiotherapy</title>
        <meta
          name="description"
          content="Get in touch with Kinocare Physiotherapy. Visit us, call, or send a message. We're here to answer your questions and help you start your recovery journey."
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
                  Contact <span className="text-primary">Us</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  We're here to help. Reach out with any questions or to schedule your appointment.
                </p>
              </div>
            </div>
          </section>

          {/* Contact Content */}
          <section className="py-12 md:py-16">
            <div className="container">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Contact Form */}
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-6">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name *</Label>
                        <Input id="name" required placeholder="Your name" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input id="email" type="email" required placeholder="your@email.com" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" type="tel" placeholder="099862 74264" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input id="subject" required placeholder="How can we help?" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        required
                        placeholder="Tell us more about your inquiry..."
                        rows={6}
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-secondary hover:bg-secondary-hover"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </div>

                {/* Contact Info & Map */}
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-6">Get in Touch</h2>
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <MapPin className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold mb-1">Visit Us</div>
                          <div className="text-sm text-muted-foreground">
                            Neminath Society, 10, opposite pinakin society,<br />
                            near shantivan, Ahmedabad, Gujarat 380007
                          </div>
                          <a
                            href="https://maps.app.goo.gl/jezZDSjma7vBdooX8"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:text-primary-hover mt-1 inline-block"
                          >
                            Get Directions →
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Phone className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold mb-1">Call Us</div>
                          <a
                            href="tel:+919986274264"
                            className="text-sm text-muted-foreground hover:text-primary"
                          >
                            099862 74264
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Mail className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold mb-1">Email Us</div>
                          <a
                            href="mailto:info@kinocare.com"
                            className="text-sm text-muted-foreground hover:text-primary"
                          >
                            info@kinocare.com
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Clock className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold mb-1">Hours</div>
                          <div className="text-sm text-muted-foreground space-y-1">
                            <div>Mon-Fri: 8:00 AM - 7:00 PM</div>
                            <div>Sat: 9:00 AM - 5:00 PM</div>
                            <div>Sun: Closed</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Map */}
                  <div className="relative aspect-video rounded-xl overflow-hidden shadow-card">
                    <a
                      href="https://maps.app.goo.gl/jezZDSjma7vBdooX8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full h-full"
                      aria-label="View Kinocare Physiotherapy location on Google Maps"
                    >
                      <iframe
                        src="https://www.google.com/maps?q=Neminath+Society,+10,+opposite+pinakin+society,+near+shantivan,+Ahmedabad,+Gujarat+380007&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Kinocare Physiotherapy Location - Ahmedabad"
                        className="absolute inset-0 pointer-events-none"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/5 hover:bg-black/10 transition-colors cursor-pointer">
                        <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg text-sm font-semibold text-primary">
                          Click to view on Google Maps
                        </div>
                      </div>
                    </a>
                  </div>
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
