import CountUp from "react-countup";
import { placeholder } from "../data/placeholder";
import { siteConfig } from "../data/site";
import { projects } from "../data/projects";

export function About() {
  const projectsDelivered = siteConfig.stats.projectsDelivered ?? projects.length;

  return (
    <section id="about" className="px-6 md:px-12 py-24 md:py-32 scroll-mt-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="order-2 md:order-1">
          <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-paper mb-6">
            About
          </h2>
          <p className="text-paper/70 leading-relaxed max-w-md">
            IZUNNA designs digital products and the visual systems that hold them
            together — case studies, interfaces, brand identities, and the motion
            that connects them. Raw, high-contrast, and built to be remembered.
          </p>

          <div className="mt-12 flex gap-12">
            <div>
              <div
                className="font-mono text-neon"
                style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)" }}
              >
                <CountUp end={siteConfig.stats.yearsExperience} duration={2} enableScrollSpy scrollSpyOnce />
              </div>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-paper/50">
                Years of Experience
              </p>
            </div>
            <div>
              <div
                className="font-mono text-neon"
                style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)" }}
              >
                <CountUp end={projectsDelivered} duration={2} enableScrollSpy scrollSpyOnce />
              </div>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-paper/50">
                Projects Delivered
              </p>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <img
            src={placeholder(900, 1100, "Profile+Photo")}
            alt="IZUNNA — profile"
            className="w-full object-cover"
            style={{ filter: "sepia(100%) brightness(150%) contrast(200%)" }}
          />
        </div>
      </div>
    </section>
  );
}
