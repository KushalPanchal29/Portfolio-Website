import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"

export function Projects() {
  const projects = [
    {
      title: "Bone Fracture Classification",
      description:
        "Built CNN classifying X-rays with 99.57% accuracy and presented findings to clinical partners. Applied augmentation and data standards to improve generalization across diverse hospital datasets. Authored project report and demo, translating metrics for non-technical healthcare stakeholders.",
      image: "/placeholder.svg?height=200&width=400",
      technologies: ["Python", "Tensorflow", "Keras", "Numpy"],
      githubUrl: "https://github.com/KushalPanchal29/Bone-Fracture-Classification",
      liveUrl: "https://example.com",
      featured: true,
    },
    {
      title: "Socio (Social Media Application)",
      description:
        "Architected social app for 500+ users and led product planning and launch across modules. Implemented JWT auth and optimized queries, showcasing 25% faster APIs in team demos. Drove UX improvements with responsive UI, coordinating feedback from beta testers and product partners.",
      image: "/placeholder.svg?height=200&width=400",
      technologies: ["React.js", "Node.js", "MySQL", "MongoDB"],
      githubUrl: "https://github.com/KushalPanchal29/socio-app",
      liveUrl: "https://example.com",
      featured: true,
    },
    {
      title: "Library Management System",
      description:
        "Engineered a desktop platform facilitating book circulation, fine tracking, and account monitoring with a dynamic GUI. Integrated a MySQL database to ensure reliable storage and smooth query performance across operations. Introduced role-based access for students and staff, reinforcing usability and efficiency in library workflows.",
      image: "/placeholder.svg?height=200&width=400",
      technologies: ["Python", "Tkinter", "MySQL"],
      githubUrl: "https://github.com/KushalPanchal29/Library-Management-System",
      liveUrl: "https://example.com",
      featured: true,
    }
  ]

  const featuredProjects = projects.filter((project) => project.featured)
  const otherProjects = projects.filter((project) => !project.featured)

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Projects</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            A showcase of my recent work, featuring full-stack applications, research projects, and open-source
            contributions that demonstrate my technical skills and problem-solving abilities.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          {/* <h3 className="text-2xl font-bold text-slate-900 mb-8">Projects</h3> */}
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                {/* <div className="aspect-video relative overflow-hidden">
                  <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
                </div> */}
                <CardHeader>
                  <CardTitle className="text-xl text-slate-900">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {/* <Button size="sm" variant="outline" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </a>
                    </Button> */}
                    {/* {project.liveUrl && (
                      <Button size="sm" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                    )} */}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          {/* <h3 className="text-2xl font-bold text-slate-900 mb-8">Other Projects</h3> */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg text-slate-900">{project.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-4 text-sm">{project.description}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-1 h-3 w-3" />
                        Code
                      </a>
                    </Button>
                    {project.liveUrl && (
                      <Button size="sm" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-1 h-3 w-3" />
                          Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
