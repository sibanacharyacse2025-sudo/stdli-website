"use client"

import Link from "next/link"
import { Download, ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] rounded-full bg-accent/20 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-chart-3/15 blur-[80px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-border/50 mb-8 animate-fade-in">
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="text-sm text-muted-foreground">AI-Powered Learning Platform</span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <span className="text-balance">Stdili – AI Powered</span>
          <br />
          <span className="gradient-text text-balance">Smart Learning Platform</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in text-balance" style={{ animationDelay: '0.2s' }}>
          Learn smarter, connect better, grow faster. Transform your educational journey with AI-powered tools, expert mentors, and a vibrant community.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <Button
            size="lg"
            asChild
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all hover:scale-105 gap-2 px-8 h-12"
          >
            <a
              href="https://github.com/sibanacharyacse2025-sudo/study-life/releases/download/v1.0/app-debug.apk"
              download
            >
              <Download className="h-5 w-5" />
              Download APK
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-border/50 hover:bg-secondary/50 transition-all hover:scale-105 gap-2 px-8 h-12"
          >
            <Link href="/signup">
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/3 left-10 hidden lg:block animate-bounce" style={{ animationDuration: '3s' }}>
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 backdrop-blur-sm border border-border/30" />
        </div>
        <div className="absolute bottom-1/3 right-10 hidden lg:block animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent/30 to-chart-3/30 backdrop-blur-sm border border-border/30" />
        </div>
        <div className="absolute top-1/2 right-20 hidden xl:block animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}>
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-chart-3/30 to-primary/30 backdrop-blur-sm border border-border/30" />
        </div>
      </div>
    </section>
  )
}
