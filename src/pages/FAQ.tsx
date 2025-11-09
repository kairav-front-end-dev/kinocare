import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Helmet } from "react-helmet";

const faqs = [
  {
    question: "What should I bring to my first appointment?",
    answer: "Please bring your health card, a list of current medications, any relevant medical reports or imaging results, and wear comfortable clothing that allows easy access to the area being treated.",
  },
  {
    question: "Do I need a doctor's referral?",
    answer: "No, you don't need a referral to see a physiotherapist. However, some insurance plans may require one for coverage. We recommend checking with your insurance provider.",
  },
  {
    question: "How long is each session?",
    answer: "Initial assessments typically last 45-60 minutes, while follow-up treatments are usually 30-45 minutes. The duration depends on your specific needs and treatment plan.",
  },
  {
    question: "Will my insurance cover physiotherapy?",
    answer: "Most extended health insurance plans cover physiotherapy. Coverage varies by provider and plan. We provide detailed receipts that you can submit to your insurance company for reimbursement.",
  },
  {
    question: "How many sessions will I need?",
    answer: "The number of sessions varies depending on your condition, severity, and treatment goals. After your initial assessment, we'll provide a recommended treatment plan with an estimated timeline.",
  },
  {
    question: "What should I wear to my appointment?",
    answer: "Wear comfortable, loose-fitting clothing that allows your therapist to access and assess the affected area. Athletic wear is ideal. For lower body treatments, shorts are recommended.",
  },
  {
    question: "Can I book same-day appointments?",
    answer: "Yes, we offer same-day appointments based on availability. Call us in the morning to check for openings, or book online to see our current availability.",
  },
  {
    question: "What is your cancellation policy?",
    answer: "We require 24 hours notice for cancellations or rescheduling. Late cancellations or no-shows may be subject to a cancellation fee.",
  },
  {
    question: "Do you offer direct billing?",
    answer: "Yes, we offer direct billing for most insurance providers. Please bring your insurance information to your first appointment, and we'll handle the billing process for you.",
  },
  {
    question: "What types of payment do you accept?",
    answer: "We accept cash, debit, Visa, Mastercard, and American Express. Payment is due at the time of service unless you're using direct billing with your insurance.",
  },
  {
    question: "Is parking available?",
    answer: "Yes, we have free parking available on-site for all patients. The parking lot is located behind the building with accessible spots near the entrance.",
  },
  {
    question: "Do you treat children?",
    answer: "Yes, we have specialized pediatric physiotherapists on our team who work with children of all ages, from infants to teenagers.",
  },
];

export default function FAQ() {
  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | Kinocare Physiotherapy</title>
        <meta
          name="description"
          content="Find answers to common questions about physiotherapy services, appointments, insurance, and what to expect during your visit to Kinocare."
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
                  Frequently Asked <span className="text-primary">Questions</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  Everything you need to know about physiotherapy services, appointments, and what to expect.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ Content */}
          <section className="py-12 md:py-16">
            <div className="container">
              <div className="max-w-3xl mx-auto">
                <Accordion type="single" collapsible className="space-y-4">
                  {faqs.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`item-${index}`}
                      className="border border-border rounded-lg px-6 bg-card"
                    >
                      <AccordionTrigger className="text-left hover:no-underline py-4">
                        <span className="font-semibold">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-12 md:py-16 bg-muted">
            <div className="container">
              <div className="max-w-2xl mx-auto text-center space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold">
                  Still Have Questions?
                </h2>
                <p className="text-muted-foreground">
                  Our team is here to help. Contact us directly and we'll be happy to assist you.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href="/contact" className="inline-block">
                    <button className="bg-secondary hover:bg-secondary-hover text-white px-6 py-3 rounded-lg font-medium">
                      Contact Us
                    </button>
                  </a>
                  <a href="/booking" className="inline-block">
                    <button className="border border-border hover:bg-accent px-6 py-3 rounded-lg font-medium">
                      Book an Appointment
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
