import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Phone, Calendar, ArrowRight } from "lucide-react";

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative bg-gradient-to-br from-background via-background to-muted py-12 md:py-20 lg:py-28">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                {t("hero.title")}{" "}
                <span className="text-primary">{t("hero.titleHighlight")}</span> {t("hero.titleSuffix")}
              </h1>
              <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {t("hero.description")}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link to="/booking">
                <Button size="lg" className="w-full sm:w-auto bg-secondary hover:bg-secondary-hover gap-2">
                  <Calendar className="h-5 w-5" />
                  {t("hero.bookAssessment")}
                </Button>
              </Link>
              <a href="tel:+919986274264">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto gap-2"
                >
                  <Phone className="h-5 w-5" />
                  {t("hero.callNow")}
                </Button>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="pt-6 border-t border-border">
              <div className="grid grid-cols-3 gap-4 text-center lg:text-left">
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-primary">500+</div>
                  <div className="text-xs md:text-sm text-muted-foreground">{t("hero.happyPatients")}</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-primary">15+</div>
                  <div className="text-xs md:text-sm text-muted-foreground">{t("hero.yearsExperience")}</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-primary">98%</div>
                  <div className="text-xs md:text-sm text-muted-foreground">{t("hero.successRate")}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden shadow-elevated">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=800&fit=crop"
                alt="Professional physiotherapist working with patient in modern clinic setting"
                className="object-cover w-full h-full"
                loading="eager"
              />
              {/* Overlay Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-card/95 backdrop-blur p-4 rounded-lg shadow-lg">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{t("hero.sameDayAppointments")}</div>
                    <div className="text-xs text-muted-foreground">
                      {t("hero.sameDayDescription")}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10" />
    </section>
  );
}
