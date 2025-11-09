import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Check, CheckCircle2, Clock, User, Phone, Mail, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams, Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Helmet } from "react-helmet";

interface AppointmentData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  serviceType: string;
  date: string;
  time: string;
  notes: string;
}

export default function Booking() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [date, setDate] = useState<Date>();
  const [serviceType, setServiceType] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBooked, setIsBooked] = useState(false);
  const [appointmentData, setAppointmentData] = useState<AppointmentData | null>(null);
  const { toast } = useToast();

  // Pre-select service type from URL parameter
  useEffect(() => {
    const serviceParam = searchParams.get("service");
    if (serviceParam) {
      setServiceType(serviceParam);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Store appointment data
    const appointment: AppointmentData = {
      firstName,
      lastName,
      email,
      phone,
      serviceType,
      date: date ? format(date, "PPP") : "",
      time: t(`booking.times.${time}`) || time,
      notes,
    };

    setAppointmentData(appointment);
    setIsBooked(true);
    setIsSubmitting(false);

    toast({
      title: t("booking.successTitle"),
      description: t("booking.successDescription"),
    });
  };

  return (
    <>
      <Helmet>
        <title>Book an Appointment | Kinocare Physiotherapy</title>
        <meta
          name="description"
          content="Book your physiotherapy appointment online. Choose your preferred date, time, and therapist. Same-day appointments available."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12 md:py-16 lg:py-20">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              {/* Header */}
              <div className="text-center mb-8 md:mb-12">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  {t("booking.title")}{" "}
                  <span className="text-primary">{t("booking.titleHighlight")}</span>
                </h1>
                <p className="text-base md:text-lg text-muted-foreground">
                  {t("booking.description")}
                </p>
              </div>

              {/* Success Card */}
              {isBooked && appointmentData ? (
                <Card className="bg-card border-2 border-primary/20 shadow-card">
                  <CardHeader className="text-center pb-4">
                    <div className="flex justify-center mb-4">
                      <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle2 className="h-10 w-10 text-primary" />
                      </div>
                    </div>
                    <CardTitle className="text-2xl md:text-3xl text-primary">
                      {t("booking.successTitle")}
                    </CardTitle>
                    <CardDescription className="text-base mt-2">
                      {t("booking.successDescription")}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="bg-muted/50 rounded-lg p-6 space-y-4">
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <CalendarIcon className="h-5 w-5 text-primary" />
                        {t("booking.appointmentDetailsTitle")}
                      </h3>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <User className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="text-sm text-muted-foreground">{t("booking.name")}</div>
                            <div className="font-medium">{appointmentData.firstName} {appointmentData.lastName}</div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="text-sm text-muted-foreground">{t("booking.email")}</div>
                            <div className="font-medium">{appointmentData.email}</div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="text-sm text-muted-foreground">{t("booking.phone")}</div>
                            <div className="font-medium">{appointmentData.phone}</div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <FileText className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="text-sm text-muted-foreground">{t("booking.serviceTypeLabel")}</div>
                            <div className="font-medium">{t(`booking.serviceTypes.${appointmentData.serviceType === "dry-needling" ? "dryNeedling" : appointmentData.serviceType}`) || appointmentData.serviceType}</div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <CalendarIcon className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="text-sm text-muted-foreground">{t("booking.date")}</div>
                            <div className="font-medium">{appointmentData.date}</div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <div className="text-sm text-muted-foreground">{t("booking.time")}</div>
                            <div className="font-medium">{t(`booking.times.${appointmentData.time}`) || appointmentData.time}</div>
                          </div>
                        </div>
                      </div>

                      {appointmentData.notes && (
                        <div className="pt-4 border-t border-border">
                          <div className="text-sm text-muted-foreground mb-2">{t("booking.additionalNotesLabel")}</div>
                          <div className="text-sm">{appointmentData.notes}</div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button
                        onClick={() => {
                          setIsBooked(false);
                          setAppointmentData(null);
                          setFirstName("");
                          setLastName("");
                          setEmail("");
                          setPhone("");
                          setServiceType("");
                          setDate(undefined);
                          setTime("");
                          setNotes("");
                        }}
                        variant="outline"
                        className="flex-1"
                      >
                        {t("booking.bookAnother")}
                      </Button>
                      <Link to="/" className="flex-1">
                        <Button className="w-full bg-secondary hover:bg-secondary-hover">
                          {t("booking.returnHome")}
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                /* Form Card */
                <form
                  onSubmit={handleSubmit}
                  className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-card space-y-6"
                >
                  {/* Personal Info */}
                  <div className="space-y-4">
                    <h2 className="text-lg font-semibold">{t("booking.personalInfo")}</h2>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">{t("booking.firstName")} *</Label>
                        <Input 
                          id="firstName" 
                          required 
                          placeholder="John" 
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">{t("booking.lastName")} *</Label>
                        <Input 
                          id="lastName" 
                          required 
                          placeholder="Doe" 
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">{t("booking.email")} *</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          required 
                          placeholder="john@example.com" 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">{t("booking.phone")} *</Label>
                        <Input 
                          id="phone" 
                          type="tel" 
                          required 
                          placeholder="099862 74264" 
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Appointment Details */}
                  <div className="space-y-4">
                    <h2 className="text-lg font-semibold">{t("booking.appointmentDetails")}</h2>

                    <div className="space-y-2">
                      <Label htmlFor="service">{t("booking.serviceType")} *</Label>
                      <Select required value={serviceType} onValueChange={setServiceType}>
                        <SelectTrigger id="service">
                          <SelectValue placeholder={t("booking.selectService")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="assessment">{t("booking.serviceTypes.assessment")}</SelectItem>
                          <SelectItem value="sports">{t("booking.serviceTypes.sports")}</SelectItem>
                          <SelectItem value="manual">{t("booking.serviceTypes.manual")}</SelectItem>
                          <SelectItem value="dry-needling">{t("booking.serviceTypes.dryNeedling")}</SelectItem>
                          <SelectItem value="exercise">{t("booking.serviceTypes.exercise")}</SelectItem>
                          <SelectItem value="pediatric">{t("booking.serviceTypes.pediatric")}</SelectItem>
                          <SelectItem value="geriatric">{t("booking.serviceTypes.geriatric")}</SelectItem>
                          <SelectItem value="womens">{t("booking.serviceTypes.womens")}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>{t("booking.preferredDate")} *</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {date ? format(date, "PPP") : t("booking.pickDate")}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              initialFocus
                              disabled={(date) => date < new Date()}
                              className="pointer-events-auto"
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="time">{t("booking.preferredTime")} *</Label>
                        <Select required value={time} onValueChange={setTime}>
                          <SelectTrigger id="time">
                            <SelectValue placeholder={t("booking.selectTime")} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="8">{t("booking.times.8")}</SelectItem>
                            <SelectItem value="9">{t("booking.times.9")}</SelectItem>
                            <SelectItem value="10">{t("booking.times.10")}</SelectItem>
                            <SelectItem value="11">{t("booking.times.11")}</SelectItem>
                            <SelectItem value="12">{t("booking.times.12")}</SelectItem>
                            <SelectItem value="13">{t("booking.times.13")}</SelectItem>
                            <SelectItem value="14">{t("booking.times.14")}</SelectItem>
                            <SelectItem value="15">{t("booking.times.15")}</SelectItem>
                            <SelectItem value="16">{t("booking.times.16")}</SelectItem>
                            <SelectItem value="17">{t("booking.times.17")}</SelectItem>
                            <SelectItem value="18">{t("booking.times.18")}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                  </div>

                  {/* Additional Info */}
                  <div className="space-y-2">
                    <Label htmlFor="notes">{t("booking.additionalNotes")}</Label>
                    <Textarea
                      id="notes"
                      placeholder={t("booking.notesPlaceholder")}
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-secondary hover:bg-secondary-hover"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          {t("booking.submitting")}
                        </>
                      ) : (
                        <>
                          <Check className="h-4 w-4 mr-2" />
                          {t("booking.requestAppointment")}
                        </>
                      )}
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground text-center">
                    {t("booking.terms")}
                  </p>
                </form>
              )}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
