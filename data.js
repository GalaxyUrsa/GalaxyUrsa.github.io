// Homepage content. Project order is preserved within each group.
window.SITE_DATA = {
  education: [
    {
      start: "2021-09",
      end: "2025-06",
      stage: "Bachelor's Degree",
      school: "Wuhan University of Technology",
    },
    {
      start: "2025-09",
      end: null,
      stage: "Master's Degree",
      school: "Sun Yat-sen University",
    },
  ],
  projectGroups: [
    {
      id: "ocean-intelligence",
      name: "Pisces",
    },
    {
      id: "agent",
      name: "Agent",
    },
    {
      id: "maritime-perception",
      name: "Maritime",
    },
  ],
  projects: [
    {
      id: "pisces-ocean",
      groupId: "ocean-intelligence",
      start: "2026-04",
      end: null,
      name: "Pisces-Ocean",
      summary:
        "A deep learning research project for reconstructing three-dimensional ocean temperature-salinity fields.",
      stack: ["Python", "Deep Learning", "3D Reconstruction"],
      description:
        "Pisces-Ocean is the prediction core of a broader 3D ocean framework, focusing on learning spatial relationships in temperature and salinity observations to recover volumetric ocean fields.",
      architecture: {
        src: "assets/Pisces-Ocean.jpg",
        thumbnail: "assets/pisces-ocean-preview.webp",
        alt: "Pisces-Ocean model architecture",
        caption: "Pisces-Ocean architecture",
      },
      links: [
        {
          label: "GitHub",
          url: "https://github.com/GalaxyUrsa/Pisces-Ocean",
        },
      ],
    },
    {
      id: "pisces-explorer",
      groupId: "ocean-intelligence",
      start: "2026-07",
      end: null,
      name: "Pisces-Explorer",
      summary:
        "An interactive tool for exploring Pisces-Ocean outputs across 2D and 3D ocean variables with time-series animation.",
      stack: ["JavaScript", "Scientific Visualization"],
      description:
        "Designed as the visual exploration layer for Pisces-Ocean, the interface brings multidimensional model outputs into coordinated spatial views and time-series animation so evolving ocean structures can be inspected more directly.",
      architecture: {
        src: "assets/pisces-explorer.png",
        thumbnail: "assets/pisces-explorer-preview.webp",
        alt: "Four browser views use FastAPI. Explorer and Region have separate runtimes and share Pisces-Hub assets with simulation and inference.",
        caption: "Pisces-Explorer architecture",
      },
      links: [
        {
          label: "GitHub",
          url: "https://github.com/GalaxyUrsa/Pisces-Explorer",
        },
      ],
    },
    {
      id: "pisces-agent",
      groupId: "ocean-intelligence",
      name: "Pisces-Agent",
      start: "2026-11",
      milestone: "v1.0 release",
      summary:
        "A local workbench for asking questions about ocean data and tracing the answers to datasets and product manuals.",
      description:
        "Compare regional time series, inspect vertical profiles and export plots, tables and reports with references to the underlying evidence.",
      stack: ["Python", "FastAPI", "React", "NetCDF"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/GalaxyUrsa/Pisces-Agent",
        },
      ],
      architecture: {
        src: "assets/pisces-agent.png",
        thumbnail: "assets/pisces-agent-preview.webp",
        alt: "Pisces-Agent connects a ReAct agent to ocean analysis tools and document retrieval.",
        caption: "Pisces-Agent architecture",
      },
    },
    {
      id: "life-symphony",
      groupId: "agent",
      start: "2026-08",
      end: null,
      name: "Life Symphony",
      summary:
        "An AI-assisted memoir companion that helps older adults preserve their life stories through gentle interviews and structured memory organization.",
      stack: ["Python", "JavaScript", "Fastapi", "React", "Multimodal Agent"],
      description:
        "Life Symphony guides older adults through conversational life-story interviews, transforms confirmed memories into structured cards and life maps, and generates exportable memoir chapters. It integrates speech transcription, photo understanding, text-to-speech, and privacy-aware memory management while using only facts confirmed by the user.",
      architecture: {
        src: "assets/Life-Symphony.png",
        thumbnail: "assets/life-symphony-preview.webp",
        alt: "Life Symphony system architecture",
        caption: "Life Symphony architecture",
      },
      links: [
        {
          label: "GitHub",
          url: "https://github.com/GalaxyUrsa/Life_Symphony",
        },
        {
          label: "Demo",
          url: "http://8.163.57.28:8000/",
        },
      ],
    },
    {
      id: "finpilot",
      groupId: "agent",
      name: "FinPilot",
      start: "2026-11",
      milestone: "Public release",
      summary:
        "A conversational banking assistant for exploring spending, scheduling transfers and planning budgets with simulated accounts.",
      description:
        "Users review a proposed plan in the mobile interface, confirm the details and follow the result in their transaction history.",
      stack: ["TypeScript", "Vue", "LangGraph", "Fastify"],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/GalaxyUrsa/FinPilot",
        },
      ],
      architecture: {
        src: "assets/finpilot.png",
        thumbnail: "assets/finpilot-preview.webp",
        alt: "Mobile and admin apps connect through a Fastify backend to agent orchestration, business execution and a SQLite sandbox store.",
        caption: "FinPilot architecture",
      },
    },
    {
      id: "drone-search-and-rescue",
      groupId: "maritime-perception",
      start: "2023-09",
      end: "2025-09",
      name: "Drone-Search-And-Rescue",
      summary:
        "A YOLOv5-based framework for detecting people in distress from live drone RTMP video streams.",
      stack: ["Python", "YOLOv5", "RTMP"],
      description:
        "The project connects live video ingestion with an object-detection pipeline to support rapid identification of people in distress from aerial maritime footage.",
      architecture: {
        src: "assets/drone-search-and-rescue.png",
        thumbnail: "assets/drone-search-and-rescue-preview.webp",
        alt: "Search-and-rescue monitoring dashboard and mission history backed by Flask, a video processing pipeline and flight telemetry playback.",
        caption: "Drone-Search-And-Rescue architecture",
      },
      links: [
        {
          label: "GitHub",
          url: "https://github.com/GalaxyUrsa/Drone-Search-And-Rescue",
        },
      ],
    },
  ],
  capabilityFocus: {
    label: "Systems Focus",
    title: "AI for Science and Software Systems Engineering",
    description:
      "Building scientific AI models, intelligent agents, and reliable software systems for real-world applications.",
  },
  skills: [
    {
      name: "Python",
      description: "Model development, data processing, and real-time inference workflows.",
      projectIds: [
        "pisces-ocean",
        "drone-search-and-rescue",
        "pisces-explorer",
        "life-symphony",
        "pisces-agent",
      ],
    },
    {
      name: "Deep Learning",
      description: "3D temperature-salinity field reconstruction and YOLOv5 object detection.",
      projectIds: ["pisces-ocean", "drone-search-and-rescue"],
    },
    {
      name: "JavaScript",
      description: "Interactive interfaces for scientific data exploration.",
      projectIds: ["pisces-explorer", "life-symphony", "pisces-agent", "finpilot"],
    },
    {
      name: "Agent",
      description:
        "Design and development of intelligent agents with multimodal interaction, structured memory, and task-oriented workflows.",
      projectIds: ["life-symphony", "pisces-agent", "finpilot"],
    },
  ],
};
