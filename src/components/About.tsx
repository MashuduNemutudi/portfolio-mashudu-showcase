import { Card } from "@/components/ui/card";
import { GraduationCap, Award, Users, BookOpen } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Education",
      description:
        "Diploma in Computer Science from Tshwane University of Technology. I completed my Work Integrated Learning at ICEP and a six-month Certificate in Cyber Security at the University of Johannesburg (January–June 2026); the certificate is pending.",
    },
    {
      icon: Award,
      title: "Achievements",
      description:
        "Built the Mbevha Motors Management System, now used by the business. I was Chairperson of Geekulcha Student Society in 2025 and Scrum Master at MAISH Hackathon.",
    },
    {
      icon: Users,
      title: "Leadership & Mentorship",
      description:
        "I mentored young learners at Kidathon and helped participants with coding challenges at the Telkom 10x Hackathon.",
    },
    {
      icon: BookOpen,
      title: "Continuous Learning",
      description:
        "My training includes Java Fundamentals (Code with Mosh), five freeCodeCamp certificates, HP LIFE business and cybersecurity courses, and Scrum Master training.",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 animated-gradient opacity-10" aria-hidden="true"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-5xl font-bold mb-5 tracking-tight">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Computer Science graduate with experience in software development and IT support.
            </p>
          </div>

          {/* Main Story */}
          <div className="mb-16 animate-fade-in animate-delay-200">
            <Card className="p-6 md:p-12 shadow-soft hover-glow">
              <div className="space-y-6 text-base md:text-lg leading-relaxed">
                <p>
                  I graduated with a <strong>Diploma in Computer Science</strong> from Tshwane University of Technology
                  and completed my Work Integrated Learning at the Informatics Community Engagement Programme (ICEP).
                  There, I built web and mobile features, integrated APIs and worked with an agile team.
                </p>
                <p>
                  I’m now an <strong>IT Technical Support Intern at Nkgwete IT Solutions</strong>, supporting users at
                  Eskom Megawatt Park. I help with hardware, software, connectivity and system issues, and escalate them
                  when needed.
                </p>
                <p>
                  At <strong>Mbevha Motors (Pty) Ltd</strong>, I worked in administration and built the management
                  system the business uses for inventory, vehicle servicing, quotations and invoicing. It’s built with
                  React, Node.js, Express and PostgreSQL, and I continue to maintain it.
                </p>
                <p>
                  I work with <strong>Java</strong>, <strong>JavaScript</strong>, <strong>Python</strong> and{" "}
                  <strong>SQL</strong>, and have built projects with <strong>React</strong>,{" "}
                  <strong>React Native</strong>, <strong>Node.js</strong>, <strong>Express</strong> and{" "}
                  <strong>Java EE</strong>. I’ve also worked with PostgreSQL, Oracle SQL and MySQL.
                </p>
                <p>
                  Outside work, I was Chairperson of Geekulcha Student Society in 2025 and Scrum Master at MAISH
                  Hackathon. I’ve also mentored learners at Kidathon and Telkom 10x Hackathon.
                </p>
              </div>
            </Card>
          </div>

          {/* Highlights Grid */}
          <ul className="grid md:grid-cols-2 gap-6 list-none">
            {highlights.map((highlight, index) => (
              <li key={highlight.title}>
                <Card
                  className={`h-full p-6 shadow-soft hover-glow transition-transform duration-medium hover:-translate-y-1 animate-fade-in animate-delay-${(index + 3) * 100}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                      <highlight.icon size={22} className="text-primary-foreground" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2 text-foreground">{highlight.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-sm">{highlight.description}</p>
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ul>

          {/* Professional Summary */}
          <div className="mt-16 text-center animate-fade-in animate-delay-400">
            <Card className="p-8 bg-gradient-card border-0 shadow-soft">
              <blockquote className="text-base md:text-lg text-muted-foreground italic max-w-3xl mx-auto leading-relaxed">
                My experience includes first-line IT support at Eskom Megawatt Park and full-stack development, including
                a management system used in Mbevha Motors’ day-to-day work.
              </blockquote>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
