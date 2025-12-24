
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import MainLayout from "@/Layout/ManiLayout"

// This MUST be "export default"
export default function ProjectsPage() {
    const projectsdata = [
        {
            title: "E-Commerce Platform",
            description: "Full-stack marketplace with real-time inventory management",
            tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
            image: "/ecommerce-dashboard.png",
        },
        {
            title: "Design System",
            description: "Comprehensive component library with 50+ reusable components",
            tags: ["React", "TypeScript", "Storybook", "Tailwind"],
            image: "/design-system-components.png",
        },
        {
            title: "Analytics Dashboard",
            description: "Real-time data visualization and reporting platform",
            tags: ["Next.js", "D3.js", "WebSocket", "MongoDB"],
            image: "/analytics-dashboard-charts.png",
        },
        {
            title: "Mobile App",
            description: "Cross-platform fitness tracking application",
            tags: ["React Native", "Firebase", "Redux", "Expo"],
            image: "/mobile-app-interface.png",
        },
        {
            title: "CMS Platform",
            description: "Headless CMS with visual content builder",
            tags: ["Next.js", "GraphQL", "Prisma", "AWS"],
            image: "/cms-content-management.jpg",
        }
    ]

    return (
        <MainLayout>
            <section id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <div className="space-y-12">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Featured Projects</h2>
                        <p className="text-foreground/60 text-lg">A selection of recent work showcasing my expertise</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projectsdata.map((project) => (
                            <Card key={project.title} className="overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="aspect-video bg-muted overflow-hidden">
                                    <img
                                        src={project.image || "/placeholder.svg"}
                                        alt={project.title}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-xl">{project.title}</CardTitle>
                                    <CardDescription>{project.description}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <Badge key={tag} variant="secondary" className="text-xs">
                                                {tag}
                                            </Badge>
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