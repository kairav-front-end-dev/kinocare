import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Activity,
  Heart,
  UserCheck,
  Zap,
  Baby,
  Users,
  FlowerIcon,
  Stethoscope,
} from "lucide-react";

const serviceTypes = [
  "assessment",
  "sports",
  "manual",
  "dryNeedling",
  "exercise",
  "pediatric",
  "geriatric",
  "womens",
];

const serviceIcons = {
  assessment: Stethoscope,
  sports: Activity,
  manual: UserCheck,
  "dryNeedling": Zap,
  exercise: Heart,
  pediatric: Baby,
  geriatric: Users,
  womens: FlowerIcon,
};

export function ServicesGrid() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleServiceClick = (serviceType: string) => {
    navigate(`/booking?service=${serviceType}`);
  };

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {t("services.title")}{" "}
            <span className="text-primary">{t("services.titleHighlight")}</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            {t("services.description")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {serviceTypes.map((serviceType) => {
            const Icon = serviceIcons[serviceType as keyof typeof serviceIcons];
            const mappedServiceType = serviceType === "dryNeedling" ? "dry-needling" : serviceType;
            return (
              <Card
                key={serviceType}
                className="group hover:shadow-card transition-all duration-200 border-border hover:border-primary/20 cursor-pointer"
                onClick={() => handleServiceClick(mappedServiceType)}
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">
                    {t(`services.${serviceType}.title`)}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {t(`services.${serviceType}.description`)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="ghost"
                    className="w-full justify-start px-0 text-primary hover:text-primary-hover hover:bg-transparent"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleServiceClick(mappedServiceType);
                    }}
                  >
                    {t("services.bookNow")}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* <div className="text-center mt-12">
          <Link to="/services/assessment">
            <Button size="lg" className="bg-secondary hover:bg-secondary-hover">
              View All Services
            </Button>
          </Link>
        </div> */}
      </div>
    </section>
  );
}
