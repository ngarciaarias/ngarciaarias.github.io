// projects.js
// Portfolio project data.
//
// CONVENTIONS
//   Render optional fields conditionally (e.g. `project.links.length && ...`).
// - Dates use ISO "YYYY-MM" for sorting, plus a ready-to-display string.
// - `type` is one of: "paid" | "academic" | "personal" (see `projectTypes`).
// - Text fields are plain strings (no markdown/HTML).
// - `contributions` items have an optional `label` (e.g. "Backend")... 
// can  render as a bold lead-in, a badge, or ignore.
import type { Project, Category, ProjectType } from '../types/project'
export const projectTypes: Record<ProjectType, { label: string }> = {
    paid: { label: "Paid role" },
    academic: { label: "Academic" },
    personal: { label: "Personal" },
};

export const categories: Category[] = [
    {
        id: "interactive-data-tools",
        label: "Interactive Data Tools",
        description: "Dashboards and atlases that make research data explorable by the public.",
        order: 1,
    },
    {
        id: "web-applications",
        label: "Web Applications",
        description: "Full-stack applications, from backend APIs to interactive frontends.",
        order: 2,
    },
    {
        id: "design-research",
        label: "Design & Research",
        description: "User research, prototyping, and evaluation of interface designs.",
        order: 3,
    },
];

export const projects: Project[] = [
    {
        id: "restoration-atlas",
        title: "Community Salmon Restoration Atlas",
        tagline: "TODO",
        category: "interactive-data-tools",
        featured: true,
        order: 1,

        type: "paid",
        typeNote: null,
        organization: "Pacific Salmon Foundation, Marine Science Team",
        role: "Co-op",
        teamSize: null,
        dates: {
            start: "2024-01", // TODO: "YYYY-MM"
            end: null,
            display: null, // TODO: e.g. "May 2024 – Dec 2024"
        },

        tools: ["Esri Web Experience Builder", "Excel", "ArcGIS Pro", "FME Form", "Data visualization"], //todo: finalize

        about: [
            "",
        ],

        highlight:null,

        contributions: [
            {
                label: "Data Extraction and Standards Development",
                text: "Manually extracted information from Community Salmon Program Project reports for the purpose of developing data standards for Restoration Project Data collection (shared initiative with DFO). Conducted research on various automated PDF data extraction methods to enhance efficiency."
            },
            {
                label: "Design",
                text: "Designed, developed, and deployed the first draft of the Restoration Atlas Prototype Web Application using Esri Web Experience Builder."
            }, 
            {
                label: "Data processing pipeline",
                text: "Used ArcGIS Pro software to conduct various geoprocessing operations and create the Restoration Atlas Sample Web Map, to be embedded in the Restoration Atlas Prototype Web Application.",
            }
        ],

        process: null,

        links: [
            {
                label: "Product Page",
                url: "https://marinedata.psf.ca/atlases/restoration-atlas/",
                kind: "project information",
            },
        ],

        media: [
             {
                type: "image",
                src: "/images/dashboard-graphic-pixabay.svg", 
                alt: "dashboard",
                isCover: true
            }
            // TODO: add images. Example shape:
            // { type: "image", src: "/images/boat-dashboard.png", alt: "Boat cleaning products dashboard", caption: "The public-facing dashboard", isCover: true },
            // { type: "image", src: "/images/boat-dashboard-theme.png", alt: "Default vs branded Superset theme", caption: "Default theme vs. PSF-branded theme" },
        ],
    },
    // ---------------------------------------------------------------------------
    {
        id: "contaminants-atlas",
        title: "BC Contaminants Atlas",
        tagline: "TODO",
        category: "interactive-data-tools",
        featured: false,
        order: null,

        type: "paid",
        typeNote: null,
        organization: "Pacific Salmon Foundation, Marine Science Team",
        role: "Co-op",
        teamSize: null,
        dates: {
            start: "2024-01", // TODO: "YYYY-MM"
            end: null,
            display: null, // TODO: e.g. "May 2024 – Dec 2024"
        },

        tools: ["Esri Web Experience Builder", "Excel", "ArcGIS Pro", "FME Form"], //todo: finalize

        about: [
            "",
        ],

        highlight:null,

        contributions: [
            {
                label: "Data Extraction and Standards Development",
                text: "Manually extracted information from Community Salmon Program Project reports for the purpose of developing data standards for Restoration Project Data collection (shared initiative with DFO). Conducted research on various automated PDF data extraction methods to enhance efficiency."
            },
            {
                label: "Design",
                text: "Designed, developed, and deployed the first draft of the Restoration Atlas Prototype Web Application using Esri Web Experience Builder."
            }, 
            {
                label: "Data processing pipeline",
                text: "Used ArcGIS Pro software to conduct various geoprocessing operations and create the Restoration Atlas Sample Web Map, to be embedded in the Restoration Atlas Prototype Web Application.",
            }
        ],

        process: null,

        links: [
            {
                label: "Product Page",
                url: "https://marinedata.psf.ca/atlases/contaminants-atlas/",
                kind: "project information",
            },
        ],

        media: [
             {
                type: "image",
                src: "/images/dashboard-graphic-pixabay.svg", 
                alt: "dashboard",
                isCover: true
            }
            // TODO: add images. Example shape:
            // { type: "image", src: "/images/boat-dashboard.png", alt: "Boat cleaning products dashboard", caption: "The public-facing dashboard", isCover: true },
            // { type: "image", src: "/images/boat-dashboard-theme.png", alt: "Default vs branded Superset theme", caption: "Default theme vs. PSF-branded theme" },
        ],
    },
    // ---------------------------------------------------------------------------
    {
        id: "boat-cleaning-dashboard",
        title: "Boat Cleaning Products Dashboard",
        tagline:
            "An interactive public dashboard for browsing research on boat cleaning products and minimal-impact cleaning.",
        category: "interactive-data-tools",
        featured: true,
        order: 3,

        type: "paid",
        typeNote: null,
        organization: "Pacific Salmon Foundation, Marine Science Team",
        role: "Co-op",
        teamSize: null,
        dates: {
            start: null, // TODO: "YYYY-MM"
            end: null,
            display: null, // TODO: e.g. "May 2024 – Dec 2024"
        },

        tools: ["Apache Superset", "CSS", "HTML", "Data visualization", "Stakeholder collaboration"],

        about: [
            "PSF's Marine Science Team partnered with the Chemistry Department at Vancouver Island University to build a searchable dataset of boat cleaning product information, along with advice on cleaning in ways that minimize harm to the marine environment.",
            "The findings were published in a 2024 newsletter. This dashboard was built alongside it so the public could explore the research directly.",
        ],

        highlight: {
            label: "Reach",
            text: "Featured in a national media release with a reported 7.4 million views.",
        },

        contributions: [
            {
                label: "Design lead",
                text: "Led the design of the dashboard, a responsibility I was offered because of my web design background and how quickly I pick up new tools.",
            },
            {
                label: "Platform branding",
                text: "Taught myself the internals of the team's newly deployed Apache Superset platform. Reverse-engineered its sparsely documented CSS structure to build custom templates that apply PSF branding across dashboards.",
            },
            {
                label: "Feedback loop",
                text: "Collected feedback from project leads and researchers throughout, and turned it into design changes.",
            },
            {
                label: "Collaboration",
                text: "Worked with the platform's developer to request features and modifications the dashboard needed.",
            },
        ],

        process: null,

        links: [
            {
                label: "Live dashboard",
                url: "https://marinescience.info/superset/dashboard/Boat-Cleaning-and-Maintenance-Products/?expand_filters=0",
                kind: "demo",
            },
            {
                label: "National Observer coverage",
                url: "https://www.nationalobserver.com/2024/12/02/news/scientists-boat-owners-greener-maintenance",
                kind: "article",
            },
        ],

        media: [
            {
                type: "image",
                src: "/images/dashboard-graphic-pixabay.svg", 
                alt: "dashboard",
                isCover: true
            }
            // TODO: add images. Example shape:
            // { type: "image", src: "/images/boat-dashboard.png", alt: "Boat cleaning products dashboard", caption: "The public-facing dashboard", isCover: true },
            // { type: "image", src: "/images/boat-dashboard-theme.png", alt: "Default vs branded Superset theme", caption: "Default theme vs. PSF-branded theme" },
        ],
    },

    // ---------------------------------------------------------------------------
    {
        id: "java-complexity-analyzer",
        title: "Java Code Complexity Analyzer",
        tagline:
            "A web tool that analyzes Java code and shows where it is most complex, with refactoring suggestions linked to the exact lines.",
        category: "web-applications",
        featured: true,
        order: 2,

        type: "academic",
        typeNote: "Academic team project, later extended into a web app as a personal project",
        organization: "UBC, CPSC 410: Advanced Software Engineering",
        role: null, // TODO: optional, e.g. "Developer"
        teamSize: 3,
        dates: {
            start: "2026-01",
            end: "2026-04", // TODO: your notes say a 1-month timeline; confirm against resume dates
            display: "Jan 2026 – Apr 2026",
        },

        tools: ["Java", "Spring Boot", "React", "TypeScript", "Vite", "JavaParser"],

        about: [
            "This began as a team project in UBC's Advanced Software Engineering course. With two other developers, I designed and built a static analysis tool that estimates the behavioural complexity of Java methods from their control flow.",
            "The original result was a JavaFX desktop app. I later rebuilt it as a web application so anyone can try it in the browser.",
        ],

        highlight: null,

        contributions: [
            {
                label: "Team project",
                text: "Co-designed the system and its modular architecture, reviewed recent academic literature on complexity metrics to guide our approach, and coordinated parallel development through weekly meetings.",
            },
            {
                label: "Backend",
                text: "Turned the existing analysis engine into a REST API with Spring Boot. It accepts uploaded .java files and returns a JSON report of class and method metrics, refactoring hints, and an overall complexity score. Reused the original parsing and metric logic and fixed a pipeline bug that was preventing structural refactoring hints from being generated.",
            },
            {
                label: "Frontend",
                text: "Built a React + TypeScript interface to replace the desktop GUI. Users can upload their own files or try built-in samples, then explore a results dashboard with class and method breakdowns (cyclomatic complexity, nesting depth, lines of code, execution paths).",
            },
            {
                label: "Source viewer",
                text: "Selecting a refactoring suggestion jumps to the relevant code and highlights the affected range.",
            },
        ],

        process: null,

        links: [
            { label: "Live demo", url: "https://java-complexity-analyser.vercel.app/", kind: "demo" }, // TODO
            { label: "GitHub repo", url: "https://github.com/ngarciaarias/java-complexity-analyser", kind: "code" }, // TODO: put full technical breakdown in the README
        ],

        media: [
             {
                type: "image",
                src: "/images/code-icon.svg", 
                alt: "coding-cover-img",
                isCover: true
            }
            // TODO: screenshot of the results workspace with a highlighted code range;
            // a short screen recording would work well here.
            // { type: "video", src: "/videos/complexity-demo.mp4", alt: "...", caption: "..." },
        ],
    },

    // ---------------------------------------------------------------------------
    {
        id: "vancouver-tenant-support",
        title: "Vancouver Tenant Support Platform",
        tagline:
            "A design research project exploring how to help renters make more informed housing decisions.",
        category: "design-research",
        featured: false,
        order: 3,

        type: "academic",
        typeNote: "Advanced HCI Methods capstone",
        organization: "UBC, Advanced HCI Methods",
        role: "Team Member", 
        teamSize: 6,
        dates: {
            start: "2026-01",
            end: "2026-04",
            display: "Jan 2026 – Apr 2026",
        },

        tools: ["Figma", "R", "Field study", "Prototyping", "Controlled experiment"],

        about: [
            "For my Advanced HCI Methods capstone, my team ran a complete design research cycle on a real problem: renters in Vancouver often struggle to make sense of housing documents before they commit.",
            "We moved from research to prototype to experiment, documenting each stage along the way.",
        ],

        highlight: {
            label: "Key finding",
            text: null, // TODO: one sentence on the headline result of the experiment
        },

        // Rendered as an ordered sequence (e.g. timeline or numbered steps).
        process: [
            {
                step: 1,
                title: "Field study",
                text: "Designed and ran semi-structured interviews with renters, then used coding and thematic analysis to identify key problems and design requirements.", // TODO: fill in participants
            },
            {
                step: 2,
                title: "Design",
                text: "Sketched alternative designs based on those requirements and built a low-fidelity Figma prototype of a housing document review platform. Ran cognitive walkthroughs to find strengths and issues.",
            },
            {
                step: 3,
                title: "Experiment",
                text: "Designed and ran a formal controlled experiment comparing how intuitive the interface was across device types.", // TODO: add participant count
            },
            {
                step: 4,
                title: "Analysis",
                text: "Analyzed results in R (ANOVA and t-tests) and visualized them with boxplots and interaction plots.",
            },
        ],

        contributions: [
            // TODO: the most important gap. Add what YOU specifically did in a team of 6, e.g.:
            // { label: "Field study", text: "..." },
            // { label: "Prototype / experiment", text: "..." },
            {
                label: "Field study planning and execution",
                text: "Brainstormed focal points and interview questions. Coordinated interview with Vancouver Tenant's Union member. Conducted 2 interviews: 1 as interviewer and another as note-taker"
            },
            { 
                label: "Prototyping",
                text: "Contributed to prototype development process throughout entire design cycle (low-medium fidelity). Specifically, the designs for the lease flag identification page (low-fi) and mobile medium fidelity prototype for menu option A."
            },
            {
                label: "Writing",
                text: "Contributed to a series of 7 jointly written blog posts documenting the project, and authored an individual final research report with the statistical analysis.",
            },
        ],

        links: [
            { label: "Final video", url: null, kind: "video" }, // TODO
            { label: "Blog posts", url: "https://app.notion.com/p/Blog-Posts-2f146460496f80a3b5bcf22a9deb105e?source=copy_link", kind: "article" }, // TODO
        ],

        media: [
            {
                type: "image",
                src: "/images/VSP-cover.svg", 
                alt: "dashboard",
                isCover: true
            },
            {
                type: "image",
                src: "/images/VSP-platform-screenshot-mobile-1.png", 
                alt: "mobile-layout-preview",
                isCover: false
            },
            {
                type: "image",
                src: "/images/VSP-platform-screenshot-desktop-1.png", 
                alt: "desktop-layout-preview-1",
                isCover: false
            },
            // {
            //     type: "image",
            //     src: "/images/VSP-platform-screenshot-desktop-2.png", 
            //     alt: "desktop-layout-preview-2",
            //     isCover: false
            // }
            // TODO: prototype screens, an affinity diagram or theme map, an interaction plot
        ],
    },
];

// -----------------------------------------------------------------------------
