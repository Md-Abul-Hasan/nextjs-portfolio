import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import MainLayout from "@/Layout/ManiLayout"

export default function skills() {
    const skillCategories = [
        {
            category: "Frontend",
            skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "AntD"],
        },
        {
            category: "Backend",
            skills: ["Node.js", "Express", "Laravel", "PostgreSQL", "MongoDB", "GraphQL", "Prisma", "REST APIs"],
        },
        {
            category: "Tools & Platforms",
            skills: ["Git", "Docker", "AWS", "Vercel", "GitHub", "Figma"],
        },
        {
            category: "Design",
            skills: ["Accessibility", "Responsive Design", "Design Systems", "Adobe Illustrator", "Adobe Photoshop"],
        },
    ]

    return (
        <MainLayout>
            <section id="skills" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <div className="space-y-12">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Skills & Expertise</h2>
                        <p className="text-foreground/60 text-lg">Technologies and tools I work with</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {skillCategories.map((category) => (
                            <Card key={category.category}>
                                <CardHeader>
                                    <CardTitle>{category.category}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2">
                                        {category.skills.map((skill) => (
                                            <span key={skill} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </MainLayout>
    )
}
