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
  "To help businesses succeed online with dependable software and consistent, professional digital marketing — and to stay a partner they can rely on after launch.";

const PARTNERS = [
  { icon: "store", title: "Local businesses", text: "A professional website and an active social media presence." },
  { icon: "rocket", title: "Growing brands", text: "Online stores, custom applications and campaigns that scale." },
  { icon: "cap", title: "Institutes", text: "Websites, admin panels and student portals." },
];

const SERVICES = ["Business websites", "E-commerce", "Custom web applications", "Website redesign", "Social media marketing", "Complete branding"];

/**
 * Who We Are — story on the left; a calm, content-led company profile on
 * the right (mission, who we work with, what we offer).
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
              segments={[{ text: "Technology and", break: true }, { text: "marketing,", break: true }, { text: "under one roof.", highlight: true }]}
            />
            <div className="about__copy">
              <p className="lead-c">
                NUVOSID Technology is a software development and digital marketing company based in Udaipur,
                Rajasthan. We build business websites, e-commerce stores and custom web applications using React.js
                and Next.js.
              </p>
              <p className="lead-c">
                We also run social media and digital marketing for businesses — content, reels, account management,
                advertising campaigns and Google Business Profile — so your website and your marketing work together.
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
                  Who we work with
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
                  <Icon name="layers" />
                  What we offer
                </p>
                <ul className="about__chips">
                  {SERVICES.map((i) => (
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
