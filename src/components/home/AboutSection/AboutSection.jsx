"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, MQ, useGSAP } from "@/lib/animations";
import { images } from "@/data/images";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import "./AboutSection.scss";

const MISSION =
  "To help businesses grow with reliable websites, software and marketing — and to be the partner they trust long after launch.";

const PARTNERS = [
  { icon: "rocket", title: "Local businesses", text: "Websites, online stores and social media." },
  { icon: "layers", title: "Growing companies", text: "Web applications, portals and integrations." },
  { icon: "shield", title: "Institutes", text: "Academy websites, student portals and admin panels." },
];

const INDUSTRIES = ["Business websites", "E-commerce", "Web applications", "Mobile apps", "Admin panels", "Student portals", "Cloud hosting", "Social media marketing"];

/**
 * Who We Are — story on the left; a calm, content-led company profile on
 * the right (mission, who we partner with, industries).
 * Motion is limited to a one-time fade-up on scroll.
 */
export default function AboutSection() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.set(".about__profile", { autoAlpha: 1 });
        gsap.from(".about__copy > *, .about__block", {
          y: 28,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.08,
          ease: "expo.out",
          scrollTrigger: { trigger: root.current, start: "top 75%", toggleActions: "play none none none" },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="about section section--alt" aria-labelledby="about-title">
      <div className="container">
        <div className="row g-5 align-items-center">
          {/* Story */}
          <div className="col-lg-5">
            <SectionHeading
              id="about-title"
              eyebrow="Who We Are"
              size="md"
              segments={[{ text: "Engineering at", break: true }, { text: "the speed of", break: true }, { text: "imagination.", highlight: true }]}
            />
            <div className="about__copy">
              <p className="lead-c">
                NUVOSID Technology is a software development and digital marketing company based in Udaipur. We design and
                build websites, e-commerce stores, web applications and admin portals — and help businesses grow online
                with social media marketing.
              </p>
              <p className="lead-c">
                From the first conversation to launch and ongoing support, our team works closely with you — clear,
                accountable and careful about quality.
              </p>
              <div>
                <Button href="/services" variant="ghost" size="sm" icon="arrow-right">
                  Explore Services
                </Button>
              </div>
            </div>
          </div>

          {/* Company profile */}
          <div className="col-lg-7">
            <div className="about__profile" data-reveal="">
              {/* Mission */}
              <article className="about__block about__mission">
                <div className="about__mission-body">
                  <p className="about__label">
                    <Icon name="compass" />
                    Our mission
                  </p>
                  <p className="about__mission-text">{MISSION}</p>
                </div>
                <figure className="about__mission-photo">
                  <Image
                    src={images.teamCollab.src}
                    alt={images.teamCollab.alt}
                    fill
                    placeholder="blur"
                    sizes="(max-width: 767px) 100vw, 260px"
                  />
                </figure>
              </article>

              {/* Who we partner with */}
              <div className="about__block about__partners">
                <p className="about__label">
                  <Icon name="sparkles" />
                  Who we partner with
                </p>
                <ul className="about__partner-list">
                  {PARTNERS.map((p) => (
                    <li key={p.title} className="about__partner">
                      <span className="about__partner-icon">
                        <Icon name={p.icon} />
                      </span>
                      <h3 className="about__partner-title">{p.title}</h3>
                      <p className="about__partner-text">{p.text}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Industries */}
              <div className="about__block about__industries">
                <p className="about__label">
                  <Icon name="globe" />
                  What we build
                </p>
                <ul className="about__chips">
                  {INDUSTRIES.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
