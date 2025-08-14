"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  MapPin,
  Users,
  Award,
  BookOpen,
  Code,
  Database,
  Globe,
  Target,
  Music,
  Plane,
  ChevronDown,
  Sparkles,
} from "lucide-react"
import { useEffect, useState } from "react"

export default function Portfolio() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <header className="fixed top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <nav className="flex justify-between items-center">
            <h1 className="text-xl font-serif font-bold gradient-text">Nithya Shree</h1>
            <div className="flex gap-6">
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-primary" asChild>
                <a href="#about">About</a>
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-primary" asChild>
                <a href="#projects">Projects</a>
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-primary" asChild>
                <a href="#skills">Skills</a>
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-300 hover:text-primary" asChild>
                <a href="#contact">Contact</a>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <section className="min-h-screen flex items-center justify-center px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20"></div>
        <div className="container mx-auto text-center max-w-4xl relative z-10">
          <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="w-40 h-40 rounded-full mx-auto mb-8 flex items-center justify-center">
  <img
    src="/resume.jpg"
    alt="Nithya Shree"
    className="rounded-full w-full h-full object-cover object-center"
    style={{ objectPosition: "center top" }}
  />
</div>
            <h1 className="text-6xl md:text-7xl font-serif font-bold mb-6 gradient-text">Nithya Shree C K</h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-4">Code. Create. Innovate.</p>
            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">Turning ideas into flawless web solutions</p>

            <div className="flex gap-4 justify-center mb-16">
              <Button size="lg" className="bg-primary hover:bg-primary/80 text-black px-8 py-3 hover-lift" asChild>
                <a href="#contact">Let's Connect</a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-3 hover-lift bg-transparent"
                asChild
              >
                <a href="#projects">View Work</a>
              </Button>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-6 h-6 text-gray-400" />
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-serif font-bold text-center mb-16 gradient-text">About</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h3 className="text-2xl font-serif font-semibold mb-6 text-white">My Journey</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                I'm an IT professional , My primary
              focus lies in web development, where I've built projects that strengthen both technical and
                problem-solving skills.
                I also have interest in designing and creating user-friendly interfaces that enhance the overall user experience.
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                I believe in planning and organizing work early,basically not a procrastinator. 
                     </p>
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>Coimbatore, Tamil Nadu</span>
              </div>
            </div>

            <div className="space-y-6 animate-slide-in-right">
              <Card className="bg-gray-900/50 border-gray-800 hover-lift">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Target className="w-5 h-5 text-primary" />
                    Goals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Learning AI & Machine Learning</h4>
                      <p className="text-gray-400 text-sm">
                        Currently expanding my skillset into artificial intelligence and machine learning technologies.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Industry Growth</h4>
                      <p className="text-gray-400 text-sm">
                        Focused on contributing to innovative organizations while staying updated with latest tech
                        trends.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 px-6 bg-gray-950/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-serif font-bold text-center mb-16 gradient-text">Skills</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gray-900/50 border-gray-800 hover-lift animate-fade-in-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Code className="w-5 h-5 text-primary" />
                  Technical Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-white">Programming</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-primary/20 text-primary border-primary/30">Java</Badge>
                      <Badge className="bg-primary/20 text-primary border-primary/30">Python</Badge>
                      <Badge className="bg-primary/20 text-primary border-primary/30">SQL</Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-white">Web Development</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">HTML/CSS</Badge>
                      <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">JavaScript</Badge>
                      <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">React.js</Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-white">Database & Tools</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">MongoDB</Badge>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">MySQL</Badge>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Figma</Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-white flex items-center gap-2">
                      Learning <Sparkles className="w-4 h-4 text-yellow-400" />
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-yellow-500/50 text-yellow-400">
                        AI & Machine Learning
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 border-gray-800 hover-lift animate-fade-in-up animate-delay-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Code className="w-5 h-5 text-green-400" />
                  LeetCode Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Code className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="font-semibold text-white mb-2">Problem Solving Journey</h4>
                    <p className="text-gray-400 text-sm mb-4">
                      Continuously improving algorithmic thinking and coding skills through consistent practice.
                    </p>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full bg-gray-800/50 border-gray-700 text-gray-300 hover:bg-gray-700 hover:text-white hover-lift"
                    asChild
                  >
                    <a href="https://leetcode.com/u/nithya_027/" target="_blank" rel="noopener noreferrer">
                      <Code className="w-4 h-4 mr-2" />
                      View LeetCode Profile
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-serif font-bold text-center mb-16 gradient-text">Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gray-900/50 border-gray-800 hover-lift animate-fade-in-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Globe className="w-5 h-5 text-primary" />
                  Digitalized News Website
                </CardTitle>
                <CardDescription className="text-gray-400">Full-Stack Web Application</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Built a digital news platform with concise summaries, mood-based curation, and multilingual support.
                  Features audio format, quizzes, and GK content for enhanced user engagement.
                </p>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-semibold text-white">Tech Stack:</span>
                    <div className="flex flex-wrap gap-1 mt-2">
                      <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                        React.js
                      </Badge>
                      <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                        Express.js
                      </Badge>
                      <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                        Node.js
                      </Badge>
                      <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                        MongoDB
                      </Badge>
                      <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                        News API
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      Team of 3
                    </span>
                    <span>Frontend Developer</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 border-gray-800 hover-lift animate-fade-in-up animate-delay-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Database className="w-5 h-5 text-cyan-400" />
                  Expense Tracker
                </CardTitle>
                <CardDescription className="text-gray-400">Personal Finance Management</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Developed a user-friendly expense tracker to simplify budgeting and savings management, helping users
                  achieve financial goals efficiently.
                </p>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-semibold text-white">Tech Stack:</span>
                    <div className="flex flex-wrap gap-1 mt-2">
                      <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                        HTML
                      </Badge>
                      <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                        CSS
                      </Badge>
                      <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                        JavaScript
                      </Badge>
                      <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                        PHP
                      </Badge>
                      <Badge variant="secondary" className="text-xs bg-gray-800 text-gray-300">
                        MySQL
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      Team of 2
                    </span>
                    <span>Frontend Developer</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-950/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-serif font-bold text-center mb-16 gradient-text">Education & Experience</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-gray-900/50 border-gray-800 hover-lift animate-fade-in-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <BookOpen className="w-5 h-5 text-primary" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-2 border-primary pl-4">
                    <h4 className="font-semibold text-white">B.Tech - Information Technology</h4>
                    <p className="text-sm text-gray-400">Bannari Amman Institute of Technology</p>
                    <p className="text-sm text-primary">CGPA: 8.42</p>
                  </div>
                  <div className="border-l-2 border-cyan-400 pl-4">
                    <h4 className="font-semibold text-white">12th Grade - 95%</h4>
                    <p className="text-sm text-gray-400">SFS School</p>
                  </div>
                  <div className="border-l-2 border-green-400 pl-4">
                    <h4 className="font-semibold text-white">10th Grade - 87%</h4>
                    <p className="text-sm text-gray-400">Sacred Heart Convent</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-900/50 border-gray-800 hover-lift animate-fade-in-up animate-delay-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Award className="w-5 h-5 text-yellow-400" />
                  Leadership & Activities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-2 border-yellow-400 pl-4">
                    <h4 className="font-semibold text-white">Java Training Instructor</h4>
                    <p className="text-sm text-gray-400">Trained 50+ students</p>
                  </div>
                  <div className="border-l-2 border-blue-400 pl-4">
                    <h4 className="font-semibold text-white">Geo Club Event Coordinator</h4>
                    <p className="text-sm text-gray-400">Organized multiple events</p>
                  </div>
                  <div className="border-l-2 border-purple-400 pl-4">
                    <h4 className="font-semibold text-white">Conference Presentations</h4>
                    <p className="text-sm text-gray-400">MCCT'23, ICA6NT'25</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-serif font-bold text-center mb-16 gradient-text">Let's Connect</h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="animate-slide-in-left">
              <h3 className="text-2xl font-serif font-semibold mb-6 text-white">Get In Touch</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                I'm always open to discussing new opportunities, collaborations, or just having a chat about technology
                and innovation.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-gray-900/50 rounded-lg hover-lift">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium text-white">nithyashreekathiresan@gmail.com</p>
                    <p className="text-sm text-gray-400">Primary Email</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-gray-900/50 rounded-lg hover-lift">
                  <Phone className="w-5 h-5 text-green-400" />
                  <div>
                    <p className="font-medium text-white">+91 7639171643</p>
                    <p className="text-sm text-gray-400">Available for calls</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-slide-in-right">
              <h3 className="text-2xl font-serif font-semibold mb-6 text-white">Social Links</h3>
              <div className="space-y-4">
                <Button
                  variant="outline"
                  className="w-full justify-start bg-gray-900/50 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white hover-lift"
                  asChild
                >
                  <a href="https://www.linkedin.com/in/nithyashree27/" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4 mr-3 text-blue-400" />
                    LinkedIn Profile
                  </a>
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start bg-gray-900/50 border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white hover-lift"
                  asChild
                >
                  <a href="https://github.com/nithu270" target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-3 text-gray-300" />
                    GitHub Profile
                  </a>
                </Button>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-primary/10 to-cyan-500/10 rounded-lg border border-primary/20">
                <div className="flex items-center gap-2 mb-3">
                  <Music className="w-5 h-5 text-purple-400" />
                  <Plane className="w-5 h-5 text-cyan-400" />
                </div>
                <p className="text-sm text-gray-300">
                  When I'm not coding, you'll find me exploring music or planning my next travel adventure. I believe
                  creativity and exploration fuel innovation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
