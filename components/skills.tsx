import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "JavaScript/TypeScript", level: 95 },
        { name: "Python", level: 90 },
        { name: "C++", level: 90 },
        { name: "C", level: 90 },
        { name: "Java", level: 80 },
      ],
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "React/Next.js", level: 95 },
        { name: "HTML/CSS", level: 90 },
        { name: "Tailwind CSS", level: 90 },
        { name: "React Native", level: 80 },
        { name: "Angular", level: 75 },
      ],
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Express.js", level: 90 },
        { name: "Django", level: 85 },
        { name: "FastAPI", level: 85 },
        { name: "Spring Boot", level: 80 },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "PostgreSQL", level: 90 },
        { name: "MongoDB", level: 85 },
        { name: "MySQL", level: 85 },
      ],
    },
    {
      title: "Cloud & DevOps",
      skills: [
        { name: "AWS", level: 85 },
        { name: "Docker", level: 90 },
        { name: "Google Cloud", level: 75 },
      ],
    },
    {
      title: "Machine Learning",
      skills: [
        { name: "TensorFlow", level: 85 },
        { name: "PyTorch", level: 80 },
        { name: "Scikit-learn", level: 90 },
        { name: "Pandas/NumPy", level: 90 },
        { name: "Jupyter", level: 85 },
      ],
    },
  ]

  const tools = [
    "Git",
    "VS Code",
    "IntelliJ IDEA",
    "Postman",
    "Figma",
    "GitHub",
    "GitLab",
    "Canva",
    "SQL Workbench",
    "Solid Works",
  ]

  const certifications = [
    "Supervised Machine Learning: Regression and Classification Certificate",
    "Data Science Methodology Certificate",
    "The Complete Data Structures and Algorithms in Python Certificate",
    "CyberSecurity for Everyone",
    "Tools for Data Science Certificate",
    "What is Data Science ?",
    "The Complete 2023 Web Development Bootcamp Certificate",
  ]

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Skills & Expertise</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            A comprehensive overview of my technical skills, tools, and certifications acquired through years of
            professional experience and continuous learning.
          </p>
        </div>

        {/* Technical Skills */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl text-slate-900">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                        <span className="text-sm text-slate-500">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tools & Technologies */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">Tools & Technologies</h3>
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <Badge key={index} variant="secondary" className="text-sm py-2 px-3">
                    {tool}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-8">Certifications</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Badge className="w-6 h-6 bg-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{cert}</h4>
                      <p className="text-sm text-slate-600">Verified Certification</p>
                    </div>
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
