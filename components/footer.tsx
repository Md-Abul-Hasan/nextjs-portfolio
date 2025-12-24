"use client"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"

export default function Footer() {
    return (
        <section id="contact" className="bg-muted/50 border-t border-border mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    <div>
                        <h3 className="text-lg font-bold text-foreground mb-4">Get in Touch</h3>
                        <p className="text-foreground/60">I'm always interested in hearing about new projects and opportunities.</p>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-foreground mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="#projects" className="text-foreground/60 hover:text-foreground transition">
                                    Projects
                                </a>
                            </li>
                            <li>
                                <a href="#skills" className="text-foreground/60 hover:text-foreground transition">
                                    Skills
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-foreground/60 hover:text-foreground transition">
                                    Blog
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-foreground mb-4">Connect</h3>
                        <div className="flex gap-4">
                            <a href="https://github.com/Md-Abul-Hasan" className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition">
                                <Github size={20} />
                            </a>
                            <a href="https://www.linkedin.com/in/mohammad-abul-hasan007" className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition">
                                <Linkedin size={20} />
                            </a>
                            <a href="https://x.com/hasansohan007" className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition">
                                <Twitter size={20} />
                            </a>
                            <a href="mailto:hasansohan007@gmail.com" className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-foreground/60 text-sm">© 2025 Md. Abul Hasan. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="text-foreground/60 hover:text-foreground transition text-sm">
                            Privacy
                        </a>
                        <a href="#" className="text-foreground/60 hover:text-foreground transition text-sm">
                            Terms
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
