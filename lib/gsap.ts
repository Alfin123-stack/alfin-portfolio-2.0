import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";

// Register once. Import GSAP from this file everywhere — never register
// plugins inside components.
gsap.registerPlugin(ScrollTrigger, SplitText, Flip, MorphSVGPlugin, DrawSVGPlugin, useGSAP);

gsap.defaults({ ease: "power3.out", duration: 0.9 });
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText, Flip, MorphSVGPlugin, DrawSVGPlugin, useGSAP };
