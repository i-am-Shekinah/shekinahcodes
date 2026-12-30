import { useMemo, useState } from "react";
import ProjectsCard from "./ui/ProjectsCard";
import {
    PROJECT_CATEGORIES,
    projects,
    type ProjectCategory,
} from "../assets/data/projects";

type FilterOption = "All" | ProjectCategory;

function Project() {
    const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
    const [showAll, setShowAll] = useState(false);

    const categoryCounts = useMemo(() => {
        const counts: Record<FilterOption, number> = {
            All: projects.length,
            "Full-Stack": 0,
            Backend: 0,
            "AI/ML": 0,
            Frontend: 0,
        };

        for (const project of projects) {
            for (const category of project.categories) {
                counts[category] += 1;
            }
        }

        return counts;
    }, []);

    const filteredProjects = useMemo(() => {
        if (activeFilter === "All") return projects;
        return projects.filter((project) =>
            project.categories.includes(activeFilter)
        );
    }, [activeFilter]);

    const featuredCount = useMemo(
        () => projects.filter((project) => project.featured).length,
        []
    );

    const isCollapsible =
        activeFilter === "All" && filteredProjects.length > featuredCount;

    const visibleProjects =
        isCollapsible && !showAll
            ? filteredProjects.filter((project) => project.featured)
            : filteredProjects;

    const hiddenCount = filteredProjects.length - visibleProjects.length;

    return (
        <section id="project" className="mx-6 md:mx-12 my-20 scroll-mt-24">
            <div data-aos="fade-up" data-aos-delay="100" className="mb-8">
                <h2 className="heading2">
                    <span className="text-neon-purple">{"<"}</span>
                    Projects
                    <span className="text-neon-purple">{" />"}</span>
                </h2>
                <div className="w-48 h-1 mt-4 relative overflow-hidden">
                    <div className="absolute inset-0 bg-linear-to-r from-neon-purple via-neon-purple to-transparent" />
                </div>
            </div>

            <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap gap-3 mb-10"
            >
                {PROJECT_CATEGORIES.map((category) => {
                    const isActive = activeFilter === category;
                    return (
                        <button
                            key={category}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveFilter(category)}
                            className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-all duration-200 hover:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-purple ${
                                isActive
                                    ? "border-neon-purple bg-neon-purple/15 text-neon-purple shadow-[0_0_12px_rgba(188,19,254,0.35)]"
                                    : "border-white/15 bg-black/40 text-gray-400 hover:border-neon-purple/50 hover:text-white"
                            }`}
                        >
                            {category}{" "}
                            <span className="opacity-70">
                                ({categoryCounts[category]})
                            </span>
                        </button>
                    );
                })}
            </div>

            <div
                data-aos="fade-up"
                data-aos-delay="150"
                className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8"
            >
                {visibleProjects.map((project) => (
                    <ProjectsCard key={project.githubLink} {...project} />
                ))}
            </div>

            {isCollapsible && (
                <div className="flex justify-center mt-10">
                    <button
                        type="button"
                        onClick={() => setShowAll((prev) => !prev)}
                        className="px-6 py-3 text-xs font-mono uppercase tracking-widest border border-neon-purple/70 text-neon-purple bg-black/40 hover:bg-neon-purple hover:text-black hover:shadow-[0_0_20px_rgba(188,19,254,0.5)] transition-all duration-300 hover:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-purple"
                    >
                        {showAll
                            ? "./show_featured_only.sh"
                            : `./show_all_projects.sh (+${hiddenCount})`}
                    </button>
                </div>
            )}
        </section>
    );
}

export default Project;