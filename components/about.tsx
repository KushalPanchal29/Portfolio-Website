import { Card, CardContent } from "@/components/ui/card"
import { Award, BookOpen, Code, Users } from "lucide-react"

export function About() {
  const highlights = [
    {
      icon: <Code className="h-8 w-8 text-blue-600" />,
      title: "1.5 Years of Experience as an Intern",
      description: "Full-stack development and AI-engineering",
    },
    {
      icon: <BookOpen className="h-8 w-8 text-blue-600" />,
      title: "One Journal Research Publication",
      description: "Research paper in top-tier conference",
    },
    {
      icon: <Award className="h-8 w-8 text-blue-600" />,
      title: "Multiple Certificates",
      description: "Recognition for academic and professional excellence",
    },
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Team Leadership",
      description: "Led cross-functional teams on complex projects",
    },
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">About Me</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            I'm a passionate software engineer and researcher with a strong background in computer science and a drive
            for innovation. My journey spans across academia and industry, where I've contributed to cutting-edge
            research.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((highlight, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-center mb-4">{highlight.icon}</div>
                <h3 className="font-semibold text-slate-900 mb-2">{highlight.title}</h3>
                <p className="text-sm text-slate-600">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <p className="text-slate-600 mb-6">
              My academic journey began with a Bachelor's degree in Computer Engineering, where I developed a strong
              foundation in algorithms, data structures, and software engineering principles. During my undergraduate
              studies, I discovered my passion for research and innovation, leading me to pursue advanced studies and
              contribute to several high-impact publications.
            </p>
            <p className="text-slate-600 mb-6">
              I am currently pursuing a Master's degree in the field of Computer Science at University of Southern 
              California. Throughout my career, I've had the opportunity to work on diverse projects ranging from web applications
              and mobile apps to machine learning systems and distributed architectures. I believe in the power of
              technology to solve real-world problems and am constantly exploring new technologies and methodologies to
              stay at the forefront of innovation.
            </p>
            <p className="text-slate-600">
              When I'm not coding or researching, you can find me contributing to open-source projects, mentoring
              aspiring developers, or exploring the latest trends in technology. I'm always excited to collaborate on
              interesting projects and connect with fellow professionals who share my passion for technology and
              innovation.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
