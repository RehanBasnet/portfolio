
const projects = [
    {
        title: "RentAll",
        category: "Car Rental System",
        description:
            "A car rental management system developed to manage vehicle information, rental operations and customer records.",
        technologies: ["Java", "HTML", "CSS"],
        github: "https://github.com/RehanBasnet/Rentall.git"
    },
    {
        title: "Gym GUI",
        category: "GUI UI",
        description:
            "A Java Swing application designed to manage gym memberships, member information and membership plans.",
        technologies: ["Java", "Swing", "OOP"],
        github: "https://github.com/RehanBasnet/GYM_GUI.git"
    },
    {
        title: "R.A Aquatics",
        category: "Business Website",
        description:
            "A website concept for an aquarium business to showcase fish, aquarium products and services.",
        technologies: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/RehanBasnet/R.A_Aquatics.git"
    },
    {
        title: "WheelsRus",
        category: "Collaborative Development Project",
        description:
            "Collaborated on a team-based vehicle rental platform. Contributed to the hero trailer button, project documentation, server-side changes and GitHub-based development workflows.",
        technologies: [
            "Git",
            "GitHub",
            "React",
            "Node.js",
            "Express.js",
            "MongoDB",
        ],
        github: "https://github.com/stha-prasun/Summer-final"
    }


];

function Projects() {
    return (
        <section className="projects section" id="projects">
            <div className="section-heading">
                <p>MY RECENT WORK</p>
                <h2>Projects</h2>
                <span>
                    Some projects I've worked on while learning
                    and developing my technical skills.
                </span>
            </div>

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div className="project-card" key={index}>
                        <div className="project-number">
                            0{index + 1}
                        </div>

                        <p className="project-category">
                            {project.category}
                        </p>

                        <h3>{project.title}</h3>

                        <p className="project-description">
                            {project.description}
                        </p>

                        <div className="project-tech">
                            {project.technologies.map((tech) => (
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>

                        {project.github !== "#" && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                className="project-link"
                            >
                                View Project →
                            </a>
                        )}
                    </div>
                ))}
            </div>

            <div className="github-profile">
                <h3>Explore more of my work</h3>
                <p>
                    Check out my GitHub profile to see my repositories,
                    coding practice and development projects.
                </p>

                <a
                    href="https://github.com/RehanBasnet"
                    target="_blank"
                    rel="noreferrer"
                    className="primary-btn"
                >
                    Visit My GitHub →
                </a>
            </div>
        </section>
    );
}

export default Projects;
