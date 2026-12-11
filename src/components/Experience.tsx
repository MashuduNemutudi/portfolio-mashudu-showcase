import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar, CheckCircle, Headset } from "lucide-react";

type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  type: string;
  current?: boolean;
  summary: string;
  groups: { label: string; items: string[] }[];
};

const Experience = () => {
  const experiences: ExperienceItem[] = [
    {
      title: "IT Technical Support Intern",
      company: "Nkgwete IT Solutions",
      period: "3 August 2026 – Present",
      type: "Internship (Current) – On-site",
      current: true,
      summary:
        "I provide first-line IT support to users at Eskom Megawatt Park through Nkgwete IT Solutions. I troubleshoot hardware, software, connectivity and system issues, and escalate problems when needed.",
      groups: [
        {
          label: "First-Line Support & Troubleshooting",
          items: [
            "Help Eskom Megawatt Park users with hardware, software, connectivity and system issues",
            "Troubleshoot incidents and escalate problems when needed",
            "Assist users with day-to-day IT requests",
            "Support daily IT operations",
          ],
        },
        {
          label: "Enterprise IT & Service Delivery",
          items: [
            "Assist with system administration processes and documentation",
            "Work with enterprise IT support and service-management processes",
            "Deliver user support in an Eskom environment",
          ],
        },
      ],
    },
    {
      title: "Administrator",
      company: "Mbevha Motors (Pty) Ltd",
      period: "2026",
      type: "Full-Time",
      summary:
        "I handled day-to-day administration at Mbevha Motors and built the management system the business uses. I still maintain it and add features as needs change.",
      groups: [
        {
          label: "Administrative Responsibilities",
          items: [
            "Office administration and record management",
            "Preparing quotations and invoices",
            "Customer communication and support",
            "Managing business documentation",
            "Coordinating daily office operations",
            "Supporting management with administrative and operational tasks",
          ],
        },
        {
          label: "Software Development Contributions",
          items: [
            "Designed and developed the Mbevha Motors Management System while employed at the company",
            "Gathered business requirements directly from management and translated them into software solutions",
            "Designed the system architecture, database structure, and user interface",
            "Developed the frontend using React and the backend using Node.js and Express",
            "Integrated PostgreSQL for data storage and management",
            "Built authentication, inventory, quotations, invoicing, vehicle service management and administration features",
            "Continuously maintain, improve, and expand the system based on business needs",
          ],
        },
      ],
    },
    {
      title: "Frontend Developer Intern",
      company: "Informatics Community Engagement Programme (ICEP)",
      period: "July 2025 – December 2025",
      type: "Work Integrated Learning (Completed)",
      summary:
        "I completed my Work Integrated Learning at ICEP, contributing to web and mobile projects with a development team. My work included building interfaces, integrating APIs, testing features and presenting work for feedback.",
      groups: [
        {
          label: "Development & Engineering",
          items: [
            "Built frontend pages and reusable components for web and mobile apps",
            "Connected interfaces to backend services and implemented API-based create, read, update and delete features",
            "Used React Native and Expo, including SecureStore for authentication tokens",
            "Handled app state, form validation and data flow between frontend and backend",
            "Tested features and fixed authentication, integration and interface issues",
            "Helped gather requirements and support application updates",
          ],
        },
        {
          label: "Collaboration & Delivery",
          items: [
            "Worked with development teams through stand-ups, planning, reviews and stakeholder sessions",
            "Shared technical issues and progress with teammates",
            "Contributed to web and mobile work across multi-team projects",
            "Helped prepare proposals, system plans, diagrams and low- and high-fidelity prototypes",
            "Worked on the TUT Event and Library projects, including sequence and use-case diagrams",
            "Presented prototypes and app demos during Show & Tell sessions",
          ],
        },
        {
          label: "Projects & Growth",
          items: [
            "Built UbuntuExplorer at the G20 Tourism Hackathon",
            "Created Library Project mobile screens for leave requests, schedules, the admin dashboard and notifications",
            "Fixed authentication and leave-request bugs, then tested the connected mobile pages",
            "Built an Emoji App and Instagram clone with React Native",
            "Built a Salon Appointment Scheduler and World Cup Database with React",
            "Completed freeCodeCamp certificates in web design, JavaScript, frontend libraries, databases and backend APIs",
            "Completed Scrum Master training and attended the AI Student Workshop, Career Expo and Robotics Event",
          ],
        },
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 animated-gradient opacity-10" aria-hidden="true"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold mb-5 tracking-tight">
              Professional <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Real-world experience across IT support, business operations, full-stack development and agile software delivery.
            </p>
          </div>

          {/* Experience Cards */}
          <ol className="space-y-8 list-none">
            {experiences.map((exp, index) => (
              <li key={exp.title}>
                <Card
                  className={`p-6 md:p-8 shadow-soft hover-glow transition-transform duration-medium hover:-translate-y-1 animate-fade-in animate-delay-${(index + 1) * 100}`}
                >
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                        {exp.current ? (
                          <Headset size={26} className="text-primary-foreground" aria-hidden="true" />
                        ) : (
                          <Briefcase size={26} className="text-primary-foreground" aria-hidden="true" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-xl md:text-2xl font-semibold text-foreground">{exp.title}</h3>
                        <p className="text-base md:text-lg text-primary font-medium">{exp.company}</p>
                        <Badge variant="secondary" className="mt-2 bg-primary/10 text-primary hover:bg-primary/15">
                          {exp.type}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground md:pt-1">
                      <Calendar size={18} aria-hidden="true" />
                      <span className="font-medium text-sm md:text-base">{exp.period}</span>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="mb-6 p-4 bg-primary/5 rounded-lg border border-primary/10">
                    <p className="text-muted-foreground leading-relaxed">{exp.summary}</p>
                  </div>

                  {/* Grouped responsibilities */}
                  <div className="space-y-6">
                    {exp.groups.map((group) => (
                      <div key={group.label}>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/80 mb-3">
                          {group.label}
                        </h4>
                        <ul className="grid md:grid-cols-2 gap-x-6 gap-y-2.5">
                          {group.items.map((item) => (
                            <li key={item} className="flex items-start gap-3">
                              <CheckCircle size={17} className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                              <span className="text-muted-foreground text-sm leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
