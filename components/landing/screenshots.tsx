"use client"

import { 
  Bot, 
  StickyNote, 
  FileQuestion, 
  Users, 
  MessageCircle
} from "lucide-react"

const screenshots = [
  {
    title: "AI Tutor Chat",
    description: "Get instant help with any subject",
    icon: Bot,
    gradient: "from-violet-500/20 to-purple-600/20"
  },
  {
    title: "Smart Notes",
    description: "Organize your study materials",
    icon: StickyNote,
    gradient: "from-blue-500/20 to-cyan-500/20"
  },
  {
    title: "Practice Tests",
    description: "Prepare for exams effectively",
    icon: FileQuestion,
    gradient: "from-emerald-500/20 to-teal-500/20"
  },
  {
    title: "Mentor Connect",
    description: "Find your perfect mentor",
    icon: Users,
    gradient: "from-orange-500/20 to-amber-500/20"
  },
  {
    title: "Community",
    description: "Learn together with peers",
    icon: MessageCircle,
    gradient: "from-pink-500/20 to-rose-500/20"
  }
]

export function Screenshots() {
  return (
    <section id="screenshots" className="relative py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            See <span className="gradient-text">Stdili</span> in Action
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-balance">
            Explore the beautiful and intuitive interface designed for the best learning experience.
          </p>
        </div>

        {/* Screenshots carousel */}
        <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide">
          {screenshots.map((screenshot, index) => (
            <div
              key={screenshot.title}
              className="flex-shrink-0 w-[280px] sm:w-[320px] snap-center"
            >
              <div className="group relative aspect-[9/16] rounded-3xl overflow-hidden border border-border/50 bg-card hover:border-primary/50 transition-all duration-300">
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${screenshot.gradient}`} />
                
                {/* Mock phone content */}
                <div className="absolute inset-4 flex flex-col items-center justify-center text-center">
                  {/* Status bar mock */}
                  <div className="absolute top-0 left-0 right-0 h-8 flex items-center justify-between px-4">
                    <span className="text-xs text-muted-foreground">9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-2 rounded-sm bg-muted-foreground/30" />
                      <div className="w-4 h-2 rounded-sm bg-muted-foreground/30" />
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <screenshot.icon className="h-10 w-10 text-primary-foreground" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold mb-1">{screenshot.title}</h3>
                  <p className="text-sm text-muted-foreground">{screenshot.description}</p>

                  {/* Mock UI elements */}
                  <div className="mt-6 space-y-3 w-full">
                    <div className="h-3 bg-muted/30 rounded-full w-3/4 mx-auto" />
                    <div className="h-3 bg-muted/30 rounded-full w-1/2 mx-auto" />
                    <div className="h-10 bg-gradient-to-r from-primary/30 to-accent/30 rounded-xl w-full mt-4" />
                  </div>
                </div>

                {/* Bottom nav mock */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-card/80 backdrop-blur-sm border-t border-border/30 flex items-center justify-around px-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-6 h-6 rounded-full bg-muted/30" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="flex justify-center mt-6 gap-2">
          {screenshots.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === 0 ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
