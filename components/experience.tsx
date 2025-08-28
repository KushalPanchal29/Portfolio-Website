import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building, Calendar, MapPin } from "lucide-react"

export function Experience() {
  const workExperience = [
    {
      title: "Machine Learning Engineer Intern",
      company: "Span Inspection Systems Pvt. Ltd.",
      location: "Gandhinagar, India",
      period: "Aug 2024 - Apr 2025",
      type: "Internship",
      description:
        "Engineered ML models improving inspection accuracy by 18% and presented results to stakeholders. Automated defect detection for broken tablets and missing pills, cutting errors by 22% via process design. Optimized data pipelines for high-volume runs, accelerating detection by 15% and coordinating QA. Led Agile project planning with QA and developers to deploy production ML workflows on schedule.",
      technologies: ["C++", "Python", "Tensorflow", "PyTorch", "MongoDB", "LLM"],
    },
    {
      title: "Full Stack Developer Intern",
      company: "Octopus Technologies Pvt. Ltd.",
      location: "Surat, India",
      period: "May 2024 - Jul 2024",
      type: "Internship",
      description:
        "Led development of React e-commerce platform with secure authentication and intuitive user interface. Designed Node.js and MySQL REST APIs and partnered with frontend for seamless user experience. Improved performance by 20% via query tuning and UX-driven responsive design reviews across devices. Coordinated Agile sprints for a team of 5, managing scope, demos, and stakeholder feedback.",
      technologies: ["React.js", "Next.js", "Node.js", "MongoDB", "MySQL", "PostGreSQL"],
    },
    {
      title: "Backend Developer Intern",
      company: "Wealth Affinity Softech Pvt. Ltd.",
      location: "Ahmedabad, India",
      period: "May 2023 - November 2023",
      type: "Internship",
      description:
        "Developed backend services improving stock prediction accuracy by 14% for client-facing analytics dashboards. Implemented real-time streaming pipelines reducing forecast latency by 20% with cross-team integration testing. Initiated process design for ingestion handling 50K+ daily records across APIs and partner data sources. Deployed Dockerized services and mentored interns during onboarding to standardize CI/CD practices.",
      technologies: ["Python", "JavaScript", "Django", "Flask", "MySQL"],
    }
  ]

  // const internships = [
  //   {
  //     title: "Software Engineering Intern",
  //     company: "Google",
  //     location: "Mountain View, CA",
  //     period: "Summer 2019",
  //     description: "Worked on search infrastructure optimization. Improved query processing performance by 15%.",
  //     technologies: ["Java", "C++", "Protocol Buffers"],
  //   },
  //   {
  //     title: "Research Intern",
  //     company: "Microsoft Research",
  //     location: "Redmond, WA",
  //     period: "Summer 2018",
  //     description:
  //       "Contributed to machine learning research projects. Developed novel approaches for natural language processing.",
  //     technologies: ["Python", "PyTorch", "Azure ML"],
  //   },
  // ]

  return (
    <section id="experience" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Experience</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            My professional journey spans across leading tech companies and research institutions, where I've
            contributed to innovative projects and cutting-edge research.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">Work Experience</h3>
          <div className="space-y-6">
            {workExperience.map((job, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl text-slate-900">{job.title}</CardTitle>
                      <div className="flex items-center gap-2 text-slate-600 mt-1">
                        <Building className="h-4 w-4" />
                        <span className="font-medium">{job.company}</span>
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end gap-1">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Calendar className="h-4 w-4" />
                        <span>{job.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-4">{job.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-8">Internships</h3>
          <div className="space-y-6">
            {internships.map((internship, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl text-slate-900">{internship.title}</CardTitle>
                      <div className="flex items-center gap-2 text-slate-600 mt-1">
                        <Building className="h-4 w-4" />
                        <span className="font-medium">{internship.company}</span>
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end gap-1">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Calendar className="h-4 w-4" />
                        <span>{internship.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="h-4 w-4" />
                        <span>{internship.location}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 mb-4">{internship.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {internship.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  )
}
