/*Change Everything About You Here*/

const navLinks = [
    {
        name: "About",
        link: "#navAbout",
    },
    {
        name: "Experience",
        link: "#experience",
    },
    {
        name: "Work",
        link: "#work",
    },
    {
        name: "Skills",
        link: "#skills",
    },
];

const words = [
    { text: "Ideas", imgPath: "./images/ideas.svg" },
    { text: "Concepts", imgPath: "./images/concepts.svg" },
    { text: "Designs", imgPath: "./images/designs.svg" },
    { text: "Code", imgPath: "./images/code.svg" },

    { text: "Ideas", imgPath: "./images/ideas.svg" },
    { text: "Concepts", imgPath: "./images/concepts.svg" },
    { text: "Designs", imgPath: "./images/designs.svg" },
    { text: "Code", imgPath: "./images/code.svg" },
];

const abilities = [
    {
        imgPath: "./images/seo.png",
        title: "Intentional Craft",
        desc: "Every design, every detail — built with care and purpose. I believe good work doesn’t rush; it resonates.",
    },
    {
        imgPath: "./images/chat.png",
        title: "Reliable Communication",
        desc: "You’ll always know what’s happening. I stay transparent, reachable and honest throughout every stage.",
    },
    {
        imgPath: "./images/time.png",
        title: "On-Time Delivery",
        desc: "I respect your time as much as I do the work itself. You can count on me to deliver — consistently, on schedule.",
    },
];

const techStackImgs = [
    {
        name: "React Developer",
        imgPath: "./images/logos/react.png",
    },
    {
        name: "Python Developer",
        imgPath: "./images/logos/python.svg",
    },
    {
        name: "Backend Developer",
        imgPath: "./images/logos/node.png",
    },
    {
        name: "Interactive Developer",
        imgPath: "./images/logos/three.png",
    },
    {
        name: "Project Manager",
        imgPath: "./images/logos/git.svg",
    },
];

const techStackIcons = [
    {
        name: "React.js",
        modelPath: "./models/react_logo-transformed.glb",
        scale: 1,
        rotation: [0, 0, 0],
    },
    {
        name: "Three.js",
        modelPath: "./models/three.js-transformed.glb",
        scale: 0.05,
        rotation: [0, 0, 0],
    },
    {
        name: "Tailwind.css",
        modelPath: "./models/tailwind.glb",
        scale: 1.7,
        rotation: [0, 0, 0],
    },
    {
        name: "Vite",
        modelPath: "./models/git-svg-transformed.glb",
        scale: 0.05,
        rotation: [0, -Math.PI / 4, 0],
    },
];

const expCards = [
    {
        review:
            "Farah brought clarity to the WordPress workflow. She refined layouts, optimized performance and made the interface feel lighter and more intuitive. Her work wasn’t just about speed — it was about creating an experience that felt effortless and human.",
        imgPath: "./images/RentlabExp.png",
        logoPath: "./images/RentlabLogo.png",
        title: "Software Developer",
        sub: "Rentlab Sdn. Bhd.",
        date: "May 2025 - October 2025",
        responsibilities: [
            "Developed and customized responsive front-end layouts using WordPress themes and plugins, improving site usability and visual consistency across devices.",
            "Implemented styling and layout optimizations for better browser compatibility.",
            "Designed and implemented wireframes and prototypes, aligning with branding and usability standards.",
        ],
    },
    {
        review:
            "At Onyx, Farah moved between design, WordPress and project coordination with quiet precision. She shaped ideas into visuals, kept the team aligned and turned scattered concepts into something cohesive and intentional. Her balance of creativity and structure made collaboration feel natural.",
        imgPath: "./images/OnyxExp.png",
        logoPath: "./images/OnyxLogo.png",
        title: "Software Engineer",
        sub: "Onyx Innovation Sdn. Bhd.",
        date: "October 2024 - May 2025",
        responsibilities: [
            "Web Development : Designed and developed responsive web interfaces using HTML, CSS, and JavaScript, ensuring cross-browser performance.",
            "UI/UX Design : Created wireframes and implemented modern UX practices using Figma and CMS tools like WordPress and Wix Studio.",
            "Project Management : Contributed to internal project tracking and documentation, ensuring alignment between technical execution and business goals.",
            "Collaboration & System Design : Collaborated with cross-functional teams to improve site architecture and ensure performance across devices and browsers.",
        ],
    },
    {
        review:
            "For her UniKL final year project, Farah built a management system from the ground up using simple tools and clean logic. Every feature reflected her focus on usability and flow — proving that thoughtful design and clarity matter more than complexity.",
        imgPath: "./images/UniklExp.png",
        logoPath: "./images/UniklLogo.png",
        title: "Web Developer, Final Year Project",
        sub: "Universiti Kuala Lumpur (MIIT)",
        date: "Nov 2023 - September 2024",
        responsibilities: [
            "Prototyping & Design : Created wireframes and interactive prototypes to visualize website structure and user flow.",
            "Development & Maintenance : Designed and developed an interactive document management system using HTML, CSS, JavaScript, PHP and Firebase.",
            "User Testing & Improvements : Conducted usability testing and refined UI components based on feedback to enhance user experience.",
        ],
    },
];

const socialImgs = [
    /* {
        name: "insta",
        url: "https://www.instagram.com/",
        imgPath: "./images/insta.png",
    },
    {
        name: "fb",
        url: "https://www.facebook.com/",
        imgPath: "./images/fb.png",
    }, */
    {
        name: "github",
        url: "https://github.com/frhsofaris",
        imgPath: "images/github.png",
    },
    {
        name: "linkedin",
        url: "https://www.linkedin.com/in/farah-ain-sofea-aris-fadzilah-7328b930a/",
        imgPath: "images/linkedin.png",
    },
];

export {
    words,
    abilities,
    expCards,
    socialImgs,
    techStackIcons,
    techStackImgs,
    navLinks,
};