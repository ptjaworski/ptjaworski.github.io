import { FC, useEffect, useState } from "react";
import style from "./style.module.scss";
import SectionTitle from "@/components/SectionTitle";
import Item from "./Item";
import clsx from "clsx";

import { Projects } from "@/preloaded";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const [isStickyMore, setStickyMore] = useState<boolean>(false);
  useEffect(() => {
    const blocks = document.querySelectorAll(".project-item");
    const scalePrevious = 0.95;
    const translateY = (i:number) => (i + 30) * -1;

    blocks.forEach((block, index) => {
      ScrollTrigger.create({
        trigger: block,
        start: "top-=400 center-=200",
        end: "top-=600 center+=200",
        scrub: 2,

        onEnter: () => {
          blocks.forEach((item, i) => {
            const isLastVisible = i === blocks.length - 2;
            const isBefore = i < index;
            const isFarBefore = i < index - 1;

            if (isLastVisible) {
              gsap.to(item, { translateY: 0, scale: 1, duration: 0.3, ease: "power2.out" });
            } else if (isBefore) {
              gsap.to(item, {
                translateY: translateY(i),
                scale: scalePrevious,
                rotate: -0.2,
                duration: 0.3,
                ease: "power2.out"
              });
            }

            if (isFarBefore) {
              const isThirdFromEnd = i === blocks.length - 3;
              if (isThirdFromEnd) {
                gsap.fromTo(item,
                  {
                    translateY: translateY(i),
                    scale: scalePrevious,
                    rotate: -0.2,
                    opacity: 1,
                    duration: 0,
                  },
                  {
                    opacity: 0,
                    duration: 0.5
                  }
                );
              } else {
                gsap.to(item, { visibility: "hidden", duration: 0.2, ease: "linear" });
              }
            }
          });

          gsap.to(block, { translateY: 0, scale: 1, duration: 0.3, ease: "power2.out" });
          setStickyMore(true);
        },

        onEnterBack: () => {
          gsap.to(block, {
            translateY: 0,
            scale: 1,
            rotate: 0,
            background: "transparent",
            duration: 0.3,
            ease: "power2.inOut"
          });
        },

        onLeave: () => {
          gsap.to(block, { translateY: 0, scale: 1, duration: 0.3, ease: "power2.inOut" });
        },

        onLeaveBack: () => {
          blocks.forEach((item, i) => {
            if (i === index - 1) {
              gsap.to(item, {
                translateY: 0,
                opacity: 1,
                scale: 1,
                rotate: 0,
                duration: 0.3,
                ease: "power2.inOut"
              });
            }

            if (i === index - 2 && index !== 0) {
              gsap.to(item, {
                visibility: "visible",
                opacity: 1,
                scale: scalePrevious,
                translateY: translateY(i),
                duration: 0
              });

              if (i === blocks.length - 3) {
                gsap.fromTo(item, { opacity: 0 }, { opacity: 1, duration: 0.1 });
              }
            }
          });
        },
      });
    });

  }, []);



  return (
    <div>
      <div className={clsx(style.section, "content_wrapper")}>
        <div className={style.header}>
          <SectionTitle title="Latest Projects" desc="Some of the recent projects I've worked on" />
        </div>

        {Projects.map((props) => (
          <Item {...props} key={props.id} />
        ))}
        <div className={clsx(style.item, "project-item")}></div>
      </div>
      <ViewMore isSticky={isStickyMore} />
    </div>
  );
};


const ViewMore: FC<{ isSticky: boolean }> = ({ isSticky }) => {
  const navToGithub = () => {
    window.location.href = ("https://github.com/ptjaworski")
  }
  return (
    <section onClick={(navToGithub)} className={clsx(style["view_more"], isSticky && style.isSticky)}>
      <div className={style.view_more_content}>
        <p>
          <span>View More On</span>
          <svg width="54" height="52" viewBox="0 0 54 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M27.4695 0C23.9865 0 20.5375 0.686044 17.3195 2.01896C14.1016 3.35188 11.1777 5.30557 8.71478 7.76848C3.74071 12.7426 0.946289 19.4889 0.946289 26.5233C0.946289 38.2465 8.55846 48.1928 19.0882 51.7203C20.4144 51.9325 20.8387 51.1103 20.8387 50.3942V45.9118C13.4918 47.5031 11.9269 42.3576 11.9269 42.3576C10.7069 39.2809 8.98285 38.4587 8.98285 38.4587C6.56923 36.8143 9.16849 36.8673 9.16849 36.8673C11.8208 37.053 13.2266 39.5992 13.2266 39.5992C15.5341 43.6308 19.433 42.4372 20.9448 41.8006C21.1835 40.0766 21.8732 38.9096 22.6158 38.2465C16.7277 37.5835 10.5477 35.3025 10.5477 25.1971C10.5477 22.253 11.5556 19.8924 13.2796 18.0093C13.0144 17.3462 12.0861 14.5878 13.5449 11.0072C13.5449 11.0072 15.7728 10.291 20.8387 13.7125C22.9341 13.129 25.2151 12.8373 27.4695 12.8373C29.724 12.8373 32.005 13.129 34.1004 13.7125C39.1663 10.291 41.3943 11.0072 41.3943 11.0072C42.853 14.5878 41.9247 17.3462 41.6595 18.0093C43.3835 19.8924 44.3914 22.253 44.3914 25.1971C44.3914 35.329 38.1849 37.5569 32.2703 38.22C33.2251 39.0422 34.1004 40.6601 34.1004 43.1268V50.3942C34.1004 51.1103 34.5247 51.9591 35.8774 51.7203C46.4071 48.1662 53.9928 38.2465 53.9928 26.5233C53.9928 23.0402 53.3068 19.5912 51.9739 16.3732C50.641 13.1553 48.6872 10.2314 46.2243 7.76848C43.7614 5.30557 40.8375 3.35188 37.6196 2.01896C34.4016 0.686044 30.9526 0 27.4695 0Z"
              fill="currentColor"
            />
          </svg>
          <span>Github</span>
        </p>
        <a href="https://github.com/ptjaworski" target="_blank">
          <span>more</span>
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.08301 1L8.08301 8L1.08301 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Index;
