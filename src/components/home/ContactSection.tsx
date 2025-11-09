import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export function ContactSection() {
  const { t } = useTranslation();

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left: Contact Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t("contactSection.title")}{" "}
                <span className="text-primary">{t("contactSection.titleHighlight")}</span>
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                {t("contactSection.description")}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold mb-1">{t("contactSection.visitUs")}</div>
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
                    {t("contactSection.getDirections")}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold mb-1">{t("contactSection.callUs")}</div>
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
                  <div className="font-semibold mb-1">{t("contactSection.emailUs")}</div>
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
                  <div className="font-semibold mb-1">{t("contactSection.hours")}</div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div>{t("contactSection.mondayFriday")}</div>
                    <div>{t("contactSection.saturday")}</div>
                    <div>{t("contactSection.sunday")}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link to="/contact">
                <Button size="lg" className="bg-secondary hover:bg-secondary-hover">
                  {t("contactSection.contactUs")}
                </Button>
              </Link>
            </div>
          </div>

          {/* Right: Map */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[500px] rounded-xl overflow-hidden shadow-card">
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
                  {t("contactSection.clickToViewMap")}
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
