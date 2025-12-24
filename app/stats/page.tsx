import MainLayout from "@/Layout/ManiLayout"

export default function stats() {
    const stats = [
        { label: "Projects Completed", value: "24" },
        { label: "Years Experience", value: "5+" },
        { label: "Happy Clients", value: "50+" },
        { label: "Technologies", value: "15+" },
    ]

    return (
        <MainLayout>
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat) => (
                        <div key={stat.label} className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-primary">{stat.value}</div>
                            <p className="text-foreground/60 text-sm md:text-base">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>
        </MainLayout>
    )
}
