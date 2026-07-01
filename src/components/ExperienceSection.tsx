import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Building2, Calendar, MapPin, TrendingUp } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      company: "Virtusa",
      position: "Technology Business Consultant",
      location: "India",
      duration: "Apr 2022 – Jun 2023",
      logoSrc: "/virtusa.png",
      logoAlt: "Virtusa",
      achievements: [
        { impact: "Requirements to functional specifications", description: "Gathered business requirements and translated them into detailed functional specifications to drive system enhancements." },
        { impact: "Agile cross-functional delivery", description: "Partnered with cross-functional teams to deliver solutions in Agile environments, ensuring alignment with business goals." },
        { impact: "Root cause analysis", description: "Conducted root cause analysis on system issues, enabling faster resolution and improved system reliability." },
        { impact: "UAT coordination", description: "Coordinated User Acceptance Testing (UAT) by validating outputs against business requirements for successful delivery." },
        { impact: "Audit & compliance reporting", description: "Produced reports and dashboards to support audit, compliance, and data-driven business decisions." },
      ],
      technologies: ["Agile", "Requirements Gathering", "UAT", "Root Cause Analysis", "Reporting", "Dashboarding"],
    },
    {
      company: "EXL Services",
      position: "Senior Tax Analyst",
      location: "India",
      duration: "Dec 2016 – Apr 2018",
      logoSrc: "/exl.png",
      logoAlt: "EXL Services",
      achievements: [
        { impact: "US taxation process management", description: "Managed US taxation processes including tax filing and payment workflows for client portfolios." },
        { impact: "Client onboarding & compliance setup", description: "Onboarded clients and ensured accurate setup of financial and compliance data for reporting." },
        { impact: "Multi-level data validation", description: "Executed multi-level data validation checks to maintain accuracy and ensure regulatory compliance." },
        { impact: "Data quality improvement", description: "Resolved discrepancies to improve data quality and reporting accuracy in financial records." },
        { impact: "Team process streamlining", description: "Led collaboration with a team of 5 to streamline processes and enhance operational efficiency." },
      ],
      technologies: ["Tax Filing", "Data Validation", "Regulatory Compliance", "Client Onboarding", "Process Improvement", "Team Leadership"],
    },
    {
      company: "TCS (Deutsche Bank, JPMorgan)",
      position: "Business Analyst",
      location: "India",
      duration: "Aug 2014 – Dec 2016",
      logoSrc: "/Tata_Consultancy_Services_old_logo.svg.png",
      logoAlt: "Tata Consultancy Services",
      achievements: [
        { impact: "Transaction workflow analysis", description: "Analyzed transaction workflows and documented business processes to support improvements in financial systems." },
        { impact: "Stakeholder requirements leadership", description: "Led requirements gathering from stakeholders, ensuring solutions met business objectives and regulatory standards." },
        { impact: "Process improvement recommendations", description: "Recommended process improvements to enhance operational performance and efficiency." },
        { impact: "UAT validation", description: "Supported UAT by validating outputs and ensuring solutions matched business requirements." },
        { impact: "Risk & performance reporting", description: "Prepared reports and dashboards to highlight operational risks, anomalies, and performance trends." },
        { impact: "Banking platform enhancements", description: "Collaborated with teams to deliver enhancements for banking and financial platforms." },
      ],
      technologies: ["Banking Operations", "Requirements Gathering", "UAT", "Process Mapping", "Reporting", "Regulatory Compliance"],
    },
  ];

  return (
    <section id="experience" className="py-24 px-4 bg-[hsl(var(--section-bg))]">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-foreground font-space-grotesk">
            Work <span className="bg-gradient-to-r from-[hsl(202_100%_42%)] to-[hsl(202_85%_28%)] bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Business analysis, financial operations, and technology consulting across banking and financial services.
          </p>
        </div>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="rounded-lg border border-border/70 bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow duration-200">
              <CardHeader className="pb-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-20 w-[9.5rem] sm:w-[10.5rem] shrink-0 rounded-xl bg-white border border-border px-2.5 py-2 shadow-sm flex items-center justify-center overflow-hidden">
                      <img src={exp.logoSrc} alt={exp.logoAlt} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground font-space-grotesk">{exp.position}</h3>
                      <div className="flex items-center gap-2 text-[hsl(var(--primary))] font-semibold text-lg mt-1"><Building2 className="w-4 h-4 shrink-0" />{exp.company}</div>
                    </div>
                  </div>
                  <div className="flex flex-col lg:items-end gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2"><Calendar className="w-4 h-4 shrink-0" />{exp.duration}</div>
                    <div className="flex items-center gap-2"><MapPin className="w-4 h-4 shrink-0" />{exp.location}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="hidden md:block space-y-4">
                  {exp.achievements.map((a, i) => (
                    <div key={i} className="flex gap-4 p-4 bg-muted/40 rounded-lg border border-primary/10">
                      <div className="w-8 h-8 bg-primary/15 rounded-full flex items-center justify-center shrink-0 mt-1"><TrendingUp className="w-4 h-4 text-[hsl(var(--primary))]" /></div>
                      <div><div className="text-[hsl(var(--primary))] font-semibold text-lg leading-snug">{a.impact}</div><p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{a.description}</p></div>
                    </div>
                  ))}
                </div>
                <div className="md:hidden">
                  <Carousel opts={{ align: "start", loop: true }} className="w-full relative">
                    <CarouselContent className="-ml-2">
                      {exp.achievements.map((a, i) => (
                        <CarouselItem key={i} className="pl-2 basis-full">
                          <div className="flex gap-4 p-4 bg-muted/40 rounded-lg border border-primary/10">
                            <div className="w-8 h-8 bg-primary/15 rounded-full flex items-center justify-center shrink-0 mt-1"><TrendingUp className="w-4 h-4 text-[hsl(var(--primary))]" /></div>
                            <div><div className="text-[hsl(var(--primary))] font-semibold text-lg">{a.impact}</div><p className="text-muted-foreground text-sm">{a.description}</p></div>
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-2 border-border bg-background shadow-sm" />
                    <CarouselNext className="right-2 border-border bg-background shadow-sm" />
                  </Carousel>
                </div>
                <div className="pt-4 border-t border-border">
                  <h4 className="text-sm font-semibold text-muted-foreground mb-3">Skills used</h4>
                  <div className="flex flex-wrap gap-2">{exp.technologies.map((t, i) => <Badge key={i} variant="secondary" className="text-xs font-normal rounded-md bg-[hsl(var(--skill-bg))] text-foreground border border-border/60">{t}</Badge>)}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
