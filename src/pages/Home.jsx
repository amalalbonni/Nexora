import Hero from "../components/home/Hero";
import FeaturedCourses from "../components/home/FeaturedCourses";
import CategoryShowcase from "../components/home/CategoryShowcase";
import AboutNexora from "../components/home/AboutNexora";
import FinalCTA from "../components/common/FinalCTA";
import homeCTAImage from "../assets/images/home-cta-student.png";
function Home() {
  return (
    <>
      <Hero />
      <FeaturedCourses />
      <CategoryShowcase />
      <AboutNexora />
      <FinalCTA
        variant="home"
        eyebrow="YOUR NEXT CHAPTER STARTS HERE"
        title="Ready to Start Your"
        highlight=" Learning Journey?"
        description="Explore new skills, discover your potential, and take the next step toward a brighter future with Nexora."
        buttonText="Explore All Courses"
        buttonTo="/courses"
        image={homeCTAImage}
        imageAlt="Young graduate learning with a laptop"
      />
    </>
  );
}

export default Home;