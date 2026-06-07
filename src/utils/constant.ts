import { FeatureCardData, GradientCardData } from "./interfaces/card";
import scene1 from "../../public/Lottie/s2-A5/1/Ser-1.json";
import scene2 from "../../public/Lottie/s2-A5/2/Ser-2.json";
import scene3 from "../../public/Lottie/s2-A5/3/Ser-3.json";
import scene4 from "../../public/Lottie/s2-A5/4/Ser-4.json";
import scene5 from "../../public/Lottie/s2-A5/5/Ser-5.json";


export const featuresData: FeatureCardData[] = [
    {
        id: 1,
        lottie: scene1,
        icon: './s1.svg',
        title: 'Unified internal visibility',
        description: 'Bring all your operations into focus with connected, real-time dashboards.',
    },
    {
        id: 2,
        lottie: scene2,
        icon: './s2.svg',
        title: 'Logic-driven decision flows',
        description: 'Bring all your operations into focus with connected, real-time dashboards.',
    },
    {
        id: 3,
        lottie: scene3,
        icon: './s3.svg',
        title: 'Clean, API-first architecture',
        description: 'Bring all your operations into focus with connected, real-time dashboards.',
    },
    {
        id: 4,
        lottie: scene4,
        icon: './s4.svg',
        title: 'Real-time automations',
        description: 'Bring all your operations into focus with connected, real-time dashboards.',
    },
    {
        id: 5,
        lottie: scene5,
        icon: './s5.svg',
        title: 'Embedded machine learning',
        description: 'Bring all your operations into focus with connected, real-time dashboards.',
    },

]



export const gradientCardsData: GradientCardData[] = [
    {
        icon: "./b1.svg",
        forGrid: "div1",
        degree: "310",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(61, 139, 255)",
        cardBG: "radial-gradient(84.05% 62.33% at 100% 94.71%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%,  #0B0E13 100%)",
        content: "AI Monitoring & Triggers Surface insights and power actions using real-time data and pattern detection.",
    },
    {
        icon: "./b3.svg",
        forGrid: "div2",
        x: "-100",
        y: "180",
        degree: "30",
        depth: "60",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(61, 139, 255)",
        cardBG: "radial-gradient(49.08% 80.68% at 9.38% 100%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%, #0B0E13 100%)",
        content: "Automation Infrastructure Logic-based automations that reduce busywork and move faster than manual ops.",
    },
    {
        icon: "./b5.svg",
        forGrid: "div3",
        x: "180",
        y: "190",
        degree: "310",
        leftColor: "#0A7699",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(56, 207, 255)",
        cardBG: "radial-gradient(84.05% 62.33% at 100% 94.71%, rgba(56, 207, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%,  #0B0E13 100%)",
        content: "Custom Integrations Connect your internal stack across CRMs, databases, APIs, and proprietary tools.",
    },
    {
        icon: "./b2.svg",
        forGrid: "div4",
        x: "180",
        y: "10",
        degree: "220",
        depth: "60",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(61, 139, 255)",
        cardBG: "radial-gradient(95.19% 64.31% at 97% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%,  #0B0E13 100%)",
        content: "Internal Platforms Unified tools that streamline workflows across roles, teams, and systems.",
    },
    {
        icon: "./b4.svg",
        forGrid: "div5",
        x: "-80",
        y: "-80",
        degree: "140",
        depth: "10",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(61, 139, 255)",
        cardBG: "radial-gradient(83.62% 64.21% at -2.11% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%,  #0B0E13 100%)",
        content: "Dashboards & Reporting Real-time visibility and performance insight across your internal processes.",
    },
    {
        icon: "./b6.svg",
        forGrid: "div6",
        x: "190",
        y: "-20",
        degree: "310",
        leftColor: "#0A7699",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(56, 207, 255)",
        cardBG: "radial-gradient(51.77% 64.82% at 100% -10.11%, rgba(56, 207, 255, 0.5) 0%, rgba(45, 57, 78, 0) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, rgb(30, 38, 52) 0%, rgb(11, 14, 19) 100%)",
        content: "Role-Based Access Systems Control visibility, permissions, and flows across every function in your org.",
    },
];



export const solutionsCardsData: GradientCardData[] = [
    {
        icon: "./solutions/1.svg",
        forGrid: "div1",
        degree: "310",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(61, 139, 255)",
        cardBG: "radial-gradient(84.05% 62.33% at 100% 94.71%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%,  #0B0E13 100%)",
        content: "AI Workflow Engines Large‑language and vision models embedded where they create real lift: routing tickets, summarising calls, predicting demand. Deployed on your infra, tuned to your data.",
    },
    {
        icon: "./solutions/2.svg",
        forGrid: "div2",
        x: "-100",
        y: "180",
        degree: "30",
        depth: "60",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(61, 139, 255)",
        cardBG: "radial-gradient(33.34% 52.29% at 98.21% 0%, rgba(56, 207, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(49.08% 80.68% at 9.38% 100%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%, #0B0E13 100%)",
        content: "Bespoke CRM Platforms Off‑the‑shelf CRMs bend your process; ours bend to you. Custom data models, role‑based views, and real‑time insights mean your frontline always knows the next best move.",
    },
    {
        icon: "./solutions/3.svg",
        forGrid: "div3",
        x: "180",
        y: "190",
        degree: "310",
        leftColor: "#0A7699",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(56, 207, 255)",
        cardBG: "radial-gradient(52.73% 38.96% at 0% 3.02%, rgba(56, 207, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%, #1E2634 0%,  #0B0E13 100%)",
        content: "End‑to‑End Automation We map every repetitive step in your workflow, then replace it with a fault‑tolerant pipeline. From webhook ingest to on‑call alerts, actions fire themselves—so people can focus on thinking, not clicking.",
    },
    {
        icon: "./solutions/4.svg",
        forGrid: "div4",
        x: "180",
        y: "10",
        degree: "220",
        depth: "60",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(61, 139, 255)",
        cardBG: "radial-gradient(95.19% 64.31% at 97% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%,  #0B0E13 100%)",
        content: "Unified Data Dashboards Executive clarity in one glance. Live dashboards merge SaaS, SQL, and third‑party APIs so leaders steer with fresh data, not lagging exports.",
    },
    {
        icon: "./solutions/5.svg",
        forGrid: "div5",
        x: "-80",
        y: "-80",
        degree: "140",
        depth: "10",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(61, 139, 255)",
        cardBG: "radial-gradient(83.62% 64.21% at -2.11% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%, #0B0E13 100%)",
        content: "Operations Tooling Scheduling, inventory, billing, compliance—custom utilities sharpen the messy edges of day‑to‑day ops and prevent small errors from becoming expensive fires.",
    },
    {
        icon: "./solutions/6.svg",
        forGrid: "div6",
        x: "190",
        y: "-20",
        degree: "310",
        leftColor: "#0A7699",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(56, 207, 255)",
        cardBG: "radial-gradient(84.05% 62.33% at 100% 94.71%, rgba(56, 207, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%,  #0B0E13 100%)",
        content: "Real‑Time Observability Metrics, logs, and traces—consolidated into a single pane. We surface anomalies before users feel them, turning uptime from a hope into a habit.",
    },
];


export const aboutUsCardsData: GradientCardData[] = [
    {
        icon: "./a1.svg",
        forGrid: "div1",
        degree: "310",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(61, 139, 255)",
        cardBG: "radial-gradient(84.05% 62.33% at 100% 94.71%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%,  #0B0E13 100%)",
        heading: "Infrastructure‑first mindset",
        content: "We start at the foundation—data models, event pipelines, and permissions—long before UI polish. With a solid base, features grow instead of collapse.",
    },
    {
        icon: "./a2.svg",
        forGrid: "div2",
        x: "-100",
        y: "180",
        degree: "30",
        depth: "60",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(61, 139, 255)",
        heading: "Modular by default",
        cardBG: "radial-gradient(33.34% 52.29% at 98.21% 0%, rgba(56, 207, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(49.08% 80.68% at 9.38% 100%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%, #0B0E13 100%)",
        content: "All code ships as composable services. Need a new integration next quarter? Snap it in—no rewrites, no hidden coupling.",
    },
    {
        icon: "./a3.svg",
        forGrid: "div4",
        x: "180",
        y: "10",
        degree: "220",
        depth: "60",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(61, 139, 255)",
        heading: "Speed without shortcuts",
        cardBG: "radial-gradient(95.19% 64.31% at 97% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%,  #0B0E13 100%)",
        content: "Two‑week prototypes. Production‑ready in weeks, not quarters. Clean CI, robust tests, and observability baked in.",
    },
    {
        icon: "./a4.svg",
        forGrid: "div5",
        x: "-80",
        y: "-80",
        degree: "140",
        depth: "10",
        borderColorRight: "rgba(30, 38, 52, 1)",
        borderColorLeft: "rgb(61, 139, 255)",
        heading: "Built for ownership",
        cardBG: "radial-gradient(83.62% 64.21% at -2.11% 0%, rgba(61, 139, 255, 0.50) 0%, rgba(45, 57, 78, 0.00) 100%), radial-gradient(110.82% 77.49% at 56.13% -9.28%,  #1E2634 0%, #0B0E13 100%)",
        content: "Your repo, your infra, your data. We hand over docs, diagrams, and a roadmap so your team remains in control.",
    },
];



export const steps = [
    {
        title: "Discover",
        description:
            "Deep-dive workshops map goals, constraints, and hidden friction.",
        icon: "/process1.svg",
    },
    {
        title: "Architect",
        description:
            "Low-code prototypes and diagrams show exactly how the system will flow.",
        icon: "/process2.svg",
    },
    {
        title: "Build",
        description:
            "Small, senior squads ship production code with test coverage and telemetry.",
        icon: "/process3.svg",
    },
    {
        title: "Evolve",
        description:
            "We iterate on data, usage, and performance to keep leverage compounding.",
        icon: "/process4.svg",
    },
];

export const flumeHeading = "The Flume Process"