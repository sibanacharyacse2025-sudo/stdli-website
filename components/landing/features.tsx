"use client"

import { 
  Bot, 
  StickyNote, 
  FileQuestion, 
  Users, 
  MessageCircle, 
  Mic, 
  Heart
} from "lucide-react"

const features = [
  {
    icon: Bot,
    title: "AI Tutor",
    description: "Get personalized learning assistance powered by advanced AI that adapts to your learning style and pace.",
    gradient: "from-violet-500 to-purple-600"
  },
  {
    icon: StickyNote,
    title: "Smart Notes",
    description: "Create, organize, and enhance your notes with AI-powered suggestions and automatic summaries.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: FileQuestion,
    title: "Practice Exams",
    description: "Prepare for tests with AI-generated practice questions tailored to your curriculum and progress.",
    gradient: "from-emerald-500 to-teal-500"
  },
  {
    icon: Users,
    title: "Mentor Network",
    description: "Connect with experienced mentors who can guide you through your academic and career journey.",
    gradient: "from-orange-500 to-amber-500"
  },
  {
    icon: MessageCircle,
    title: "Community Groups",
    description: "Join study groups, discuss topics, and collaborate with fellow learners from around the world.",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    icon: Mic,
    title: "Voice Learning",
    description: "Learn on the go with voice-activated features and audio-based study materials.",
    gradient: "from-indigo-500 to-blue-600"
  },
  {
    icon: Heart,
    title: "AI Counsellor",
    description: "Get emotional and academic support with our AI counsellor designed to help you stay motivated and balanced.",
    gradient: "from-rose-500 to-pink-600"
  }
]

export function Features() {
  return (
    <section id="features" className="relative py-24 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Powerful Features</span> for Modern Learning
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-balance">
            Everything you need to accelerate your learning journey, all in one platform.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4`}>
                <feature.icon className="h-6 w-6 text-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-5`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
