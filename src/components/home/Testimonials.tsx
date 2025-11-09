import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonialKeys = ["testimonial1", "testimonial2", "testimonial3", "testimonial4"];

const testimonialImages = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
];

export function Testimonials() {
  const { t } = useTranslation();

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            {t("testimonials.title")}{" "}
            <span className="text-primary">{t("testimonials.titleHighlight")}</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            {t("testimonials.description")}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonialKeys.map((key, index) => (
                <CarouselItem key={key} className="md:basis-1/2 lg:basis-1/2">
                  <div className="p-1">
                    <Card className="border-border">
                      <CardContent className="p-6">
                        <div className="flex gap-0.5 mb-4">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-4 w-4 fill-primary text-primary"
                            />
                          ))}
                        </div>
                        <blockquote className="text-sm md:text-base leading-relaxed mb-6 text-foreground">
                          "{t(`testimonials.${key}.content`)}"
                        </blockquote>
                        <div className="flex items-center gap-3">
                          <img
                            src={testimonialImages[index]}
                            alt={t(`testimonials.${key}.name`)}
                            className="h-12 w-12 rounded-full object-cover"
                            loading="lazy"
                          />
                          <div>
                            <div className="font-semibold text-sm">
                              {t(`testimonials.${key}.name`)}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {t(`testimonials.${key}.role`)}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-8">
              <CarouselPrevious className="relative left-0 translate-x-0" />
              <CarouselNext className="relative right-0 translate-x-0" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
