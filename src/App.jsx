import NavBar from "./components/NavBar.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import ExperienceSection from "./sections/ExperienceSection.jsx";
import ShowcaseSection from "./sections/ShowcaseSection.jsx";
import TechStack from "./sections/TechStack.jsx";
import FeatureCards from "./sections/FeatureCards.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./sections/Footer.jsx";


const App = () => {
    return (
        <>
            <NavBar />
            <Hero />
            <About />
            <ExperienceSection />
            {/* <ShowcaseSection /> */}
            <TechStack />
            <FeatureCards />
            <Contact />
            <Footer />
        </>
    )
}

export default App
