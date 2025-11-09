import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Physiotherapy Assessment",
    serviceType: "assessment",
    description: "Comprehensive evaluation of your condition",
  },
  {
    title: "Sports Injury Rehab",
    serviceType: "sports",
    description: "Specialized recovery for athletes",
  },
  {
    title: "Manual Therapy",
    serviceType: "manual",
    description: "Hands-on treatment techniques",
  },
  {
    title: "Dry Needling / IMS",
    serviceType: "dry-needling",
    description: "Advanced pain relief technique",
  },
  {
    title: "Exercise Therapy",
    serviceType: "exercise",
    description: "Personalized rehab programs",
  },
  {
    title: "Pediatric Physiotherapy",
    serviceType: "pediatric",
    description: "Specialized care for children",
  },
  {
    title: "Geriatric Care",
    serviceType: "geriatric",
    description: "Support for older adults",
  },
  {
    title: "Women's Health",
    serviceType: "womens",
    description: "Specialized women's physiotherapy",
  },
];

const aboutLinks = [
  { title: "Our Story", href: "/about/our-story" },
  { title: "Our Team", href: "/about/team" },
  { title: "Clinic Tour", href: "/about/clinic-tour" },
];

export function Header() {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Skip to content link for accessibility */}
      <a href="#main-content" className="skip-link">
        {t("common.skipToContent")}
      </a>

      <header
        className={cn(
          "sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur transition-all duration-200",
          isScrolled && "shadow-soft"
        )}
        style={{ contain: "layout style", position: "relative" }}
      >
        <div className="container flex h-16 items-center justify-between md:h-20 overflow-hidden gap-1 sm:gap-2" style={{ contain: "layout style", maxWidth: "100vw" }}>
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0 min-w-0 max-w-[60%] sm:max-w-none">
            <img
              src="/kinocare.jpg"
              alt="Kinocare Physiotherapy"
              className="h-8 sm:h-10 md:h-12 w-auto flex-shrink-0"
            />
            <div className="flex items-center min-w-0">
              <span className="text-lg sm:text-xl font-bold text-primary md:text-2xl whitespace-nowrap">
                Kinocare
              </span>
              <span className="ml-1 sm:ml-2 text-xs sm:text-sm text-muted-foreground hidden sm:inline whitespace-nowrap">
                Physiotherapy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <NavigationMenu>
              <NavigationMenuList>
                {/* About Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent">
                    {t("header.about")}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-48 gap-3 p-4">
                      {aboutLinks.map((link) => (
                        <li key={link.href}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={link.href}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">
                                {t(`about.${link.href.split("/").pop()?.replace("-", "") || ""}`)}
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Services Dropdown */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent">
                    {t("header.services")}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {services.map((service) => (
                        <li key={service.serviceType}>
                          <NavigationMenuLink asChild>
                            <Link
                              to={`/booking?service=${service.serviceType}`}
                              className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="text-sm font-medium leading-none">
                                {t(`services.${service.serviceType === "dry-needling" ? "dryNeedling" : service.serviceType}.title`)}
                              </div>
                              <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                {t(`services.${service.serviceType === "dry-needling" ? "dryNeedling" : service.serviceType}.description`)}
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Regular Links */}
                <NavigationMenuItem>
                  <Link
                    to="/faq"
                    className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50"
                  >
                    {t("header.faq")}
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <Link
                    to="/contact"
                    className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50"
                  >
                    {t("header.contact")}
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0 min-w-0" style={{ contain: "layout" }}>
            <div className="flex-shrink-0" style={{ minWidth: "40px", maxWidth: "120px" }}>
              <LanguageSwitcher />
            </div>
            <a href="tel:+919986274264" className="hidden md:inline-flex flex-shrink-0">
              <Button variant="outline" size="sm" className="gap-2 whitespace-nowrap">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span className="hidden xl:inline">{t("common.callNow")}</span>
              </Button>
            </a>
            <Link to="/booking" className="hidden md:block flex-shrink-0">
              <Button size="sm" className="bg-secondary hover:bg-secondary-hover whitespace-nowrap">
                {t("common.bookNow")}
              </Button>
            </Link>

            {/* Mobile Menu Trigger - Always visible on mobile */}
            <div className="lg:hidden flex-shrink-0">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="px-2 relative z-[60] flex-shrink-0"
                    aria-label="Toggle menu"
                    style={{ minWidth: '40px', minHeight: '40px' }}
                  >
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px] overflow-y-auto z-[100]">
                <nav className="flex flex-col space-y-4 mt-8">
                  <Link
                    to="/"
                    className="text-lg font-medium hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {t("common.home")}
                  </Link>

                  {/* About Links */}
                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-muted-foreground">
                      {t("header.about")}
                    </div>
                    {aboutLinks.map((link) => (
                      <Link
                        key={link.href}
                        to={link.href}
                        className="block pl-4 text-base hover:text-primary transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {t(`about.${link.href.split("/").pop()?.replace("-", "")}`)}
                      </Link>
                    ))}
                  </div>

                  {/* Services Links */}
                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-muted-foreground">
                      {t("header.services")}
                    </div>
                    {services.map((service) => {
                      const translationKey = service.serviceType === "dry-needling" ? "dryNeedling" : service.serviceType;
                      return (
                        <Link
                          key={service.serviceType}
                          to={`/booking?service=${service.serviceType}`}
                          className="block pl-4 text-base hover:text-primary transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {t(`services.${translationKey}.title`)}
                        </Link>
                      );
                    })}
                  </div>

                  <Link
                    to="/faq"
                    className="text-lg font-medium hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {t("header.faq")}
                  </Link>

                  <Link
                    to="/contact"
                    className="text-lg font-medium hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {t("header.contact")}
                  </Link>

                  <div className="pt-4 space-y-2">
                    <a href="tel:+919986274264" className="block">
                      <Button variant="outline" className="w-full gap-2">
                        <Phone className="h-4 w-4" />
                        {t("common.callNow")}
                      </Button>
                    </a>
                    <Link
                      to="/booking"
                      className="block"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Button className="w-full bg-secondary hover:bg-secondary-hover">
                        {t("header.bookAppointment")}
                      </Button>
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
