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
    other: { label: "Academic/Personal" },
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
    // restoration atlas--------------------------------------------------------------------------
    {
        id: "restoration-atlas",
        title: "Community Salmon Restoration Atlas",
        tagline: "An interactive map for viewing salmon habitat restoration projects in BC.",
        category: "interactive-data-tools",
        featured: true,
        order: 2,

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

        highlight: null,

        contributions: [
            {
                label: "Data Extraction and Standards Development",
                text: "When I was first hired at PSF, this was my main responsibility. I started by supporting their efforts for developing data standards for salmon habitat restoration project information. Since I did not come from a marine biology or conservation background, I appreciated the opportunity to learn something new! I began by working on a Data Dictionary, which outlined the kind of data that would populate the Restoration Atlas dataset. Once these standards were set, I manually reviewed project reports from restoration projects funded by the Community Salmon Program. While doing this, I also conducted research on various automated PDF data extraction methods to enhance efficiency."
            },
             {
                label: "Data processing pipeline",
                text: "While the dataset was being populated, I worked in parallel, with guidance from my supervisor, to set up the data pipeline for the atlas. I learned how to use FME Form to create reusable data transformation workflows that transformed the source Excel sheet into a geodatabase, to be used as the data source for the atlas web map and application."
            },
            {
                label: "Design",
                text: "After having familiarized myself with the kind of information that the atlas needed to show, I supported the design and development of the Restoration Atlas Prototype Web Application. I first needed to evaluate whether the application should be built using Esri Web Experience Builder or our newly built Apache Supserset platform. Because the platform needed to support an interactive map and responsive project view, we went with Experience Builder. I quickly learned how to work with the Esri ecosystem to create a prototype web application for the Atlas. I presented this prototype to the Community Salmon Program team at the end of my co-op term for our first design review, noting feedback and next steps to take into my role as Software Implementation Technician in the fall. "
            },
           
        ],

        process: null,

        links: [
            {
                label: "Product Page",
                url: "https://marinedata.psf.ca/atlases/restoration-atlas/",
                kind: "project information",
            },
             {
                label: "PSF August 2024 Newsletter",
                url: "https://marinedata.psf.ca/wp-content/uploads/PSF-MarineDataCentre-Newsletter-Sept2024-Screen.pdf",
                kind: "article",
            }
        ],

        media: [
            {
                type: "image",
                src: "/images/restoration-atlas-screenshot.png",
                alt: "dashboard",
                isCover: true
            },
            {
                type: "image",
                src: "/images/restoration-atlas-project-full-view-screenshot.png",
                alt: "restoration atlas project full view screenshot",
                isCover: false
            }
            // TODO: add images. Example shape:
            // { type: "image", src: "/images/boat-dashboard.png", alt: "Boat cleaning products dashboard", caption: "The public-facing dashboard", isCover: true },
            // { type: "image", src: "/images/boat-dashboard-theme.png", alt: "Default vs branded Superset theme", caption: "Default theme vs. PSF-branded theme" },
        ],
       
    },
    // contaminants atlas--------------------------------------------------------------------------
    {
        id: "contaminants-atlas",
        title: "BC Contaminants Atlas",
        tagline: "An interactive atlas that maps contaminant sampling across the Salish Sea and gives researchers, consultants, and the public easier access to the underlying data.",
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
            "The BC Contaminants Atlas is a collection of georeferenced environmental samples taken for contaminants analysis in the Salish Sea. The data come from a wide range of sources, including peer-reviewed literature, reports, environmental impact assessments, and government monitoring programs, and every catalogued dataset has a metadata record in an accompanying data portal.",
            "The Atlas is not meant to be a comprehensive picture of contaminant concentrations. Its goal is to make the data easier to access for researchers, environmental consultants, and the general public. It pairs an interactive map of sampling efforts over time with other sources of contaminant information in BC, along with tools for engaging with the issue, in the hope of raising awareness of marine contaminants and supporting further scientific work.",
        ],

        highlight: {
            label: "Newsletter Feature",
            text: "I was personally featured in the Marine Data Centre's August 2024 newsletter, where my contributions to the organization as a co-op student are recognized and my transition to Software Implementation Technician is announced!"
        },

        contributions: [
            // {
            //     label: "Data Extraction and Standards Development",
            //     text: "Manually extracted information from Community Salmon Program Project reports for the purpose of developing data standards for Restoration Project Data collection (shared initiative with DFO). Conducted research on various automated PDF data extraction methods to enhance efficiency."
            // },
            // {
            //     label: "Design",
            //     text: "Designed, developed, and deployed the first draft of the Restoration Atlas Prototype Web Application using Esri Web Experience Builder."
            // }, 
            // {
            //     label: "Data processing pipeline",
            //     text: "Used ArcGIS Pro software to conduct various geoprocessing operations and create the Restoration Atlas Sample Web Map, to be embedded in the Restoration Atlas Prototype Web Application.",
            // }
             {
                label: "Data Cleaning and Restructuring",
                text: "After receiving a working dataset from a project predecessor, I worked with a team member to clean up the data and restructure it to follow Darwin Core Standards. We modified variable names, introduced uniqueIDs for identifying sampling events and linked them to their respective project/program information. I carefully reviewed the table of information sources to identify any duplicates or errors in the data. "
            },
            {
                label: "Data processing pipeline",
                text: "Used ArcGIS Pro (Mapping) and FME Form (ETL) to conduct various geoprocessing operations and create the Contaminants Web Map, to be embedded in the Contaminants Atlas Prototype Web Application.",
            },
            {
                label: " Atlas first draft",
                text: "I supported project lead with the design and implementation of the atlas' first draft. I added a timeline to demonstrate the shift in sampling efforts across the years. I also added a cluster view and cluster summaries.  "
            },
             {
                label: "Project webpage",
                text: "Supported the project lead in the content planning for the Atlas project webpage on the Marine Data Centre website. "
            },
             {
                label: "Engagement",
                text: "I had the pleasure to take part in meetings with leading scientists in contaminants and discuss the state of the field in British Columbia, as well as potential areas of collaboration."
            }
        ],

        process: null,

        links: [
            {
                label: "Product Page",
                url: "https://marinedata.psf.ca/atlases/contaminants-atlas/",
                kind: "project information",
            },
            {
                label: "PSF August 2024 Newsletter",
                url: "https://marinedata.psf.ca/wp-content/uploads/PSF-MarineDataCentre-Newsletter-Sept2024-Screen.pdf",
                kind: "article",
            }
        ],

        media: [
            {
                type: "image",
                src: "/images/contaminants-atlas-screenshot.png",
                alt: "dashboard",
                isCover: true
            }
            // TODO: add images. Example shape:
            // { type: "image", src: "/images/boat-dashboard.png", alt: "Boat cleaning products dashboard", caption: "The public-facing dashboard", isCover: true },
            // { type: "image", src: "/images/boat-dashboard-theme.png", alt: "Default vs branded Superset theme", caption: "Default theme vs. PSF-branded theme" },
        ],
    },
    // -boat cleaning dashboard--------------------------------------------------------------------------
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

        tools: ["Apache Superset", "CSS", "HTML", "Data visualization",],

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
                label: "Design",
                text: "While I was initially hired to support the Restoration and Contaminants Atlas projects, my initiative and ability to pick up new tools helped me take on this extra opportunity. I quickly faimilarized myself with a newly deployed Apache Superset data visualization platform, which was set up by a team member. Under the guidance of the platform developer, my team, and the researchers involved, I helped implement the dashboard. I collected feedback from project leads and researchers throughout, and turned it into design changes. I worked with the platform's developer to request features and modifications the dashboard needed.",
            },
            {
                label: "Problem-solving",
                text: "Setting up the custom interactive graphs was quite simple. The challenge lied in the styling of the dashboard. At the time, the styling capabilities were still in early development, which meant a sparsely documented CSS selector guide and prompted some tinkering. I was able to reverse-engineer their selector naming using the browser developer tools!",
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
                label: "Project Newsletter",
                url: "https://marinescience.psf.ca/wp-content/uploads/2024/06/2024PSF-BoatCleaning-Newsletter-Screen.pdf",
                kind:"article"
            },
            {
                label: "National Observer coverage",
                url: "https://www.nationalobserver.com/2024/12/02/news/scientists-boat-owners-greener-maintenance",
                kind: "article",
            },
             {
                label: "PSF August 2024 Newsletter",
                url: "https://marinedata.psf.ca/wp-content/uploads/PSF-MarineDataCentre-Newsletter-Sept2024-Screen.pdf",
                kind: "article",
            }
        ],

        media: [
            {
                type: "image",
                src: "/images/cleaning-products-dashboard-screenshot.png",
                alt: "dashboard",
                isCover: true
            }
            // TODO: add images. Example shape:
            // { type: "image", src: "/images/boat-dashboard.png", alt: "Boat cleaning products dashboard", caption: "The public-facing dashboard", isCover: true },
            // { type: "image", src: "/images/boat-dashboard-theme.png", alt: "Default vs branded Superset theme", caption: "Default theme vs. PSF-branded theme" },
        ],
    },

    // complexity analyzer ---------------------------------------------------------------------------
    {
        id: "java-complexity-analyzer",
        title: "Code Complexity Analysis Tool",
        tagline:
            "A web tool that analyzes Java code and shows where it is most complex, with refactoring suggestions linked to the exact lines.",
        category: "web-applications",
        featured: true,
        order: 2,

        type: "other",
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
            "The original result was a JavaFX desktop app. I later rebuilt it as a web application so anyone can try it in the browser. This web application is now live (linked above).",
        ],

        highlight: null,

        contributions: [
            {
                label: "Team leadership",
                text: "Given my leadership experience, I naturally stepped into a team leader role. I led the inital system design, ensuring that it was decomposed into modular components and development tasks, enabling separate testing, smooth adaptation to changes and easier final integration. I reviewed recent academic literature on complexity metrics to guide our approach, and coordinated parallel development through weekly meetings.",
            },
            {
                label: "Backend development",
                text: "I implemented the parsing module, control flow graph module, and some analysis functionality during initial development. Once the course was over, I turned the existing analysis engine into a REST API with Spring Boot. It accepts uploaded .java files and returns a JSON report of class and method metrics, refactoring hints, and an overall complexity score. Reused the original parsing and metric logic and fixed a pipeline bug that was preventing structural refactoring hints from being generated. In preparation for deployment, I set up a Docker file.",
            },
            {
                label: "Frontend development",
                text: "Built a React + TypeScript interface to replace the desktop GUI. Only minor modification to the original GUI were made, with an addition of an interactive bar chart (using D3.js). Users can upload their own files or try built-in samples, then explore a results dashboard with class and method breakdowns (cyclomatic complexity, nesting depth, lines of code, execution paths).",
            },
        ],

        process: null,

        links: [
            { label: "Live demo", url: "https://java-complexity-analyser.vercel.app/", kind: "demo" }, // TODO
            { label: "GitHub repo", url: "https://github.com/ngarciaarias/java-complexity-analyser", kind: "code" }, 
        ],

        media: [
            {
                type: "image",
                src: "/images/complexity-analysis-screenshot.png",
                alt: "coding-cover-img",
                isCover: true
            },
            {
                type: "image",
                src: "/images/bar-chart-screenshot.png",
                alt: "A screenshot of the platform with a focus on the bar chart.",
                isCover: false
            }
            // TODO: screenshot of the results workspace with a highlighted code range;
            // a short screen recording would work well here.
            // { type: "video", src: "/videos/complexity-demo.mp4", alt: "...", caption: "..." },
        ],
    },

    // 444 project--------------------------------------------------------------------------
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
            "We moved from research to prototype to experiment, documenting each stage along the way. For a detailed run-through of each stage of our project, feel free to browse through our blog posts, linked above. ",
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
            // {
            //     type: "image",
            //     src: "/images/VSP-cover.svg", 
            //     alt: "dashboard",
            //     isCover: true
            // },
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
                isCover: true
            },
            // {
            //     type: "image",
            //     src: "/images/VSP-platform-screenshot-desktop-2.png", 
            //     alt: "desktop-layout-preview-2",
            //     isCover: false
            // }
            // TODO: prototype screens, an affinity diagram or theme map, an interaction plot
        ],
         embeds: [
            {
                title: "Medium Fidelity Figma Mobile Prototype",
                // url: "https://embed.figma.com/proto/UjStnLF5aD9mqZlIwvFDow/cpsc444figma?node-id=424-1971&p=f&scaling=min-zoom&content-scaling=fixed&page-id=273%3A759&starting-point-node-id=424%3A1971&show-proto-sidebar=1&embed-host=share",
                url: "https://www.figma.com/proto/UjStnLF5aD9mqZlIwvFDow/cpsc444figma?node-id=424-1971&p=f&t=MjS7TmRZQeUK9dCP-1&scaling=min-zoom&content-scaling=fixed&page-id=273%3A759&starting-point-node-id=424%3A1971&show-proto-sidebar=1",
                 aspectRatio: '9 / 16',
                maxWidth: '420px',
            }
        ]
    },

     // portfolio site--------------------------------------------------------------------------
    // {
    //     id: "portfolio",
    //     title: "This website!",
    //     tagline:
    //         "",
    //     category: "web-applications",
    //     featured: false,
    //     order: 2,

    //     type: "personal",
    //     typeNote: "",
    //     organization: "",
    //     role: null, // TODO: optional, e.g. "Developer"
    //     teamSize: 3,
    //     dates: {
    //         start: "2026-01",
    //         end: "2026-04", 
    //         display: "Jan 2026 – Apr 2026",
    //     },

    //     tools: [""],

    //     about: [ ""  ],

    //     highlight: null,

    //     contributions: [
    //         {
    //             label: "",
    //             text: ""  },
           
    //     ],

    //     process: null,

    //     links: [
    //         { label: "label", url: "", kind: "demo" }, // TODO
           
    //     ],

    //     media: [
    //         //notes: include original sketchbook cover photo to show where my logo came from
    //         {
    //             type: "image",
    //             src: "/images/logo.svg",
    //             alt: "",
    //             isCover: true
    //         },
    //         // TODO: screenshot of the results workspace with a highlighted code range;
    //         // a short screen recording would work well here.
    //         // { type: "video", src: "/videos/complexity-demo.mp4", alt: "...", caption: "..." },
    //     ],
    //},
];

// -----------------------------------------------------------------------------
// BLANK PROJECT ENTRY
// {
//         id: "",
//         title: "",
//         tagline:
//             "",
//         category: "",
//         featured: false,
//         order: 2,

//         type: "personal",
//         typeNote: "",
//         organization: "",
//         role: null, // TODO: optional, e.g. "Developer"
//         teamSize: 3,
//         dates: {
//             start: "2026-01",
//             end: "2026-04", 
//             display: "Jan 2026 – Apr 2026",
//         },

//         tools: [""],

//         about: [ ""  ],

//         highlight: null,

//         contributions: [
//             {
//                 label: "",
//                 text: ""  },
           
//         ],

//         process: null,

//         links: [
//             { label: "label", url: "", kind: "demo" }, // TODO
           
//         ],

//         media: [
//             {
//                 type: "image",
//                 src: "",
//                 alt: "",
//                 isCover: true
//             },
//             // TODO: screenshot of the results workspace with a highlighted code range;
//             // a short screen recording would work well here.
//             // { type: "video", src: "/videos/complexity-demo.mp4", alt: "...", caption: "..." },
//         ],
//     },