"use client"

import { Download, UserPlus, Rocket } from "lucide-react"

const steps = [
  {
    icon: Download,
    step: "01",
    title: "Download the App",
    description: "Get the Stdili app from our GitHub releases. Available as APK for Android devices."
  },
  {
    icon: UserPlus,
    step: "02",
    title: "Create Your Account",
    description: "Sign up with your email and set up your learning profile with your goals and preferences."
  },
  {
    icon: Rocket,
    step: "03",
    title: "Start Learning",
    description: "Explore AI tutoring, join communities, connect with mentors, and accelerate your growth."
  }
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            How <span className="gradient-text">Stdili</span> Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-balance">
            Get started in just three simple steps and transform your learning experience.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-px bg-gradient-to-r from-primary/50 via-accent/50 to-primary/50" />

          {steps.map((step, index) => (
            <div key={step.step} className="relative text-center">
              {/* Step number */}
              <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border border-border/50 mb-6 relative">
                <div className="absolute inset-2 rounded-full bg-card flex items-center justify-center">
                  <step.icon className="h-12 w-12 text-primary" />
                </div>
                <span className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold text-primary-foreground">
                  {step.step}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>

              {/* Arrow (mobile) */}
              {index < steps.length - 1 && (
                <div className="md:hidden flex justify-center my-6">
                  <div className="w-px h-8 bg-gradient-to-b from-primary/50 to-accent/50" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
