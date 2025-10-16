import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TitleHeader from "../components/TitleHeader";

gsap.registerPlugin(ScrollTrigger);

// process
const processSteps = [
    {
        step: "1",
        title: "Listen",
        desc: "Every project begins with understanding — listening closely to people, problem and goals before jumping into solutions.",
    },
    {
        step: "2",
        title: "Explore",
        desc: "I research, sketch and test ideas with curiosity, finding creative yet practical ways to bring clarity to complexity.",
    },
    {
        step: "3",
        title: "Design",
        desc: "I shape ideas into clean, human-centered interfaces that balance form and function — thoughtful and user friendly.",
    },
    {
        step: "4",
        title: "Build",
        desc: "I translate designs into responsive, maintainable code that feels smooth, intuitive and purposeful across every device.",
    },
    {
        step: "5",
        title: "Enhance",
        desc: "Every small detail matters — I make sure the final piece feels natural, smooth and whole.",
    },
];

const AboutSection = () => {
    useGSAP(() => {
        // fade up animation for sections
        gsap.utils.toArray(".fade-up").forEach((el) => {
            gsap.from(el, {
                y: 40,
                opacity: 0,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                },
            });
        });

        // animate skill bars on load
        gsap.utils.toArray(".skill-bar").forEach((bar) => {
            const percent = bar.getAttribute("data-percent");
            gsap.fromTo(
                bar,
                { width: "0%" },
                {
                    width: `${percent}%`,
                    duration: 1.5,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: bar,
                        start: "top 90%",
                    },
                }
            );
        });
    }, []);

    return (
        <section id="navAbout" className="w-full md:mt-40 mt-20 section-padding xl:px-0 scroll-mt-25">
            <div className="w-[90%] mx-auto h-full md:px-20 px-5 flex flex-col xl:flex-row items-center gap-16 mb-40">
            {/* Image / Illustration */}
                <div className="about-img xl:w-2/5 w-full fade-up">
                    <img
                        src="images/Nyota.png"
                        alt="Farah Ain"
                        className="rounded-2xl shadow-lg object-cover w-[70%] h-auto"
                    />
                </div>

                {/* About Text */}
                <div id="about" className="about-text xl:w-3/5 w-full space-y-6 fade-up">
                    <TitleHeader
                        title="About Me"
                        sub="⭐️ Hey, You Made It Here!"
                    />

                    <p className="text-white-70 text-lg leading-relaxed">
                        Hello! I’m <span className="font-semibold text-white">Farah Ain</span> — a Software Engineer based in Kuala Lumpur who finds joy in turning ideas into digital experiences that feel thoughtful, functional and simple. My work lives where design meets development — where logic finds its rhythm in creativity.
                    </p>

                    <p className="text-white-70 text-lg leading-relaxed">
                        I started my journey by <span className="text-white">building full-stack web applications called eClerkship Management System as my Final Year Project</span>, then dove deeper into <span className="text-white">UI/UX design and web development at Onyx Innovation</span>, and later refined my skills in <span className="text-white">front-end customization and WordPress development at Rentlab</span>. Each step taught me how to build with purpose — balancing usability, performance and emotion in every detail.
                    </p>

                    <p className="text-white-70 text-lg leading-relaxed">
                        These days, I focus on crafting clean, responsive and user-centered interfaces using <span className="text-white">HTML, CSS, JavaScript, PHP</span>, and <span className="text-white">MySQL</span>. I’ve been expanding into modern tools like <span className="text-white">React, Tailwind, .NET, REST APIs</span> and databases such as <span className="text-white">SQL Server</span> and <span className="text-white">Firebase</span> — learning something new with every project and enjoying the process as much as the outcome.
                    </p>

                    <p className="text-white-70 text-lg leading-relaxed">
                        I’m drawn to minimal, purposeful design — the kind that feels easy to use, even when it isn’t easy to build. Whether it’s sketching an idea, structuring logic or refining the final details, I approach everything with empathy, curiosity and care.
                    </p>

                    <p className="text-white-70 text-lg leading-relaxed italic">
                        Always learning. Always building. Always growing into the work I love most.
                    </p>
                </div>
            </div>

            {/* Design Process Section */}
            <div className="w-full md:px-20 px-5 mt-28 fade-up mb-40">
                <TitleHeader
                    title="My Way of Working"
                    sub="🧠 Thoughtful Steps Behind Every Project"
                />

                <div className="grid lg:grid-cols-5 sm:grid-cols-2 grid-cols-1 gap-8 mt-16">
                    {processSteps.map((item) => (
                        <div
                            key={item.title}
                            className="border border-white-10 rounded-2xl p-6 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-all duration-300 text-center"
                        >

                        <div className="text-2xl font-bold text-white mb-4">{item.step}</div>
                            <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                            <p className="text-white-60 text-base">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Skills Section */}
            <div className="w-full md:px-20 px-5 mt-28 fade-up mb-40">
                <TitleHeader
                    title="My Tech Stack"
                    sub="📚 The Skills I’ve Learned So Far"
                />

                <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-12 mt-16">
                    {/* Frontend */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-6">Frontend & Frameworks</h3>
                        <div className="flex flex-col gap-4">
                            {[
                                { name: "HTML / CSS", percent: 95 },
                                { name: "JavaScript", percent: 90 },
                                { name: "React.js", percent: 80 },
                                { name: "Tailwind CSS", percent: 80 },
                                { name: "Bootstrap", percent: 85 },
                            ].map((skill) => (
                                <div key={skill.name} className="flex flex-col gap-2">
                                    <div className="flex justify-between text-white text-lg font-medium">
                                        <span>{skill.name}</span>
                                        <span className="text-white-60">{skill.percent}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-white-10 rounded-full overflow-hidden">
                                        <div
                                            className="skill-bar h-full bg-gradient-to-r from-black-50 to-blue-400 rounded-full"
                                            data-percent={skill.percent}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Backend */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-6">Backend & Architecture</h3>
                        <div className="flex flex-col gap-4">
                            {[
                                { name: "PHP", percent: 80 },
                                { name: "C#", percent: 70 },
                                { name: ".NET / .NET Core", percent: 70 },
                                { name: "REST API Integration", percent: 70 },
                                { name: "MySQL / SQL Server", percent: 85 },
                            ].map((skill) => (
                                <div key={skill.name} className="flex flex-col gap-2">
                                    <div className="flex justify-between text-white text-lg font-medium">
                                        <span>{skill.name}</span>
                                        <span className="text-white-60">{skill.percent}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-white-10 rounded-full overflow-hidden">
                                        <div
                                            className="skill-bar h-full bg-gradient-to-r from-black-50 to-green-500 rounded-full"
                                            data-percent={skill.percent}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Design & Platforms */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-6">Designing & Platforms</h3>
                        <div className="flex flex-col gap-4">
                            {[
                                { name: "UI/UX Design", percent: 85 },
                                { name: "Figma", percent: 90 },
                                { name: "WordPress", percent: 90 },
                                { name: "WebStorm", percent: 80 },
                                { name: "Adobe Photoshop / Illustrator", percent: 80 },
                            ].map((skill) => (
                                <div key={skill.name} className="flex flex-col gap-2">
                                    <div className="flex justify-between text-white text-lg font-medium">
                                        <span>{skill.name}</span>
                                        <span className="text-white-60">{skill.percent}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-white-10 rounded-full overflow-hidden">
                                        <div
                                            className="skill-bar h-full bg-gradient-to-r from-black-50 to-orange-400 rounded-full"
                                            data-percent={skill.percent}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
