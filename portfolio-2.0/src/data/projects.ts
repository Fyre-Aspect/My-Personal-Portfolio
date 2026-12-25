import type { CoverSource } from './cover';

/** Bento tile size on the card grids. Bigger = more emphasis. */
export type TileShape = 'big' | 'wide' | 'tall' | 'small';

export type Project = CoverSource & {
  title: string;
  description: string;
  role: string;
  technologies: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  videoUrl?: string | null;
  status?: string | null;
  demoLabel?: string;
  size: TileShape;
};

export const projects: Project[] = [
  {
    title: "Saliency-Aware Video Codec",
    description:
      "A video codec for fixed surveillance cameras that placed 2nd in Computer Science at STEAM ICAC 2026. It uses YOLOv8, optical flow and spectral residual detection to find what matters in each frame, swaps everything else for a learned background, then compresses with H.265. A 1080p clip went from 33.9 MB to 6.5 MB (81% smaller) at 34.76 dB PSNR on the important regions, and the output still plays in any standard decoder.",
    role: "Computer Science Researcher",
    technologies: ["Python", "YOLOv8", "H.265 / libx265", "OpenCV", "PyTorch", "Optical Flow", "NumPy"],
    liveUrl: null,
    githubUrl: "https://github.com/SaiAmartya/steam-icac-2026",
    image: "/Medal.png",
    status: "2nd Place - STEAM ICAC 2026",
    size: "big",
  },
  {
    title: "Salvo",
    description:
      "A drone water rescue system built by a team of four. A camera watches the water, a YOLO-based model tracks people and scores how much distress each one is in, and a critical alert triggers an ESP32 to release a tethered flotation device while pinging a responder app. Backed by a $1,000 Youth Creativity Fund grant. Prototype in progress.",
    role: "Co-Founder",
    technologies: ["Python", "YOLO", "OpenCV", "FastAPI", "ESP32", "Next.js", "Firebase"],
    liveUrl: null,
    githubUrl: "https://github.com/Fyre-Aspect/SALVO",
    image: "/Salvo Drone.jpg",
    status: "Youth Creativity Fund Grant",
    size: "tall",
  },
  {
    title: "MechMania Robot Controller",
    description:
      "Researched ESP32 wireless from scratch, wrote the connection firmware, and led the handheld controller build for our puck-shooting robot. Undefeated through a 12-team ladder tournament.",
    role: "Controller Lead",
    technologies: ["ESP32", "C++", "Embedded Systems", "Wireless Comms", "Circuit Wiring"],
    liveUrl: null,
    githubUrl: null,
    image: "/Mechmania.jpg",
    status: "1st Place - 12 Teams",
    size: "wide",
  },
  {
    title: "UWaterloo Geotechnical Lab",
    description:
      "Lab assistant on a University of Waterloo study of fracture-based design for clay barriers. Prepared and tested soil samples, ran heat conduction and stress-strain tests, and used MATLAB to plot and analyze the results.",
    role: "Lab Assistant & Soil Tester",
    technologies: ["MATLAB", "Data Analysis", "Soil Testing", "Lab Research"],
    liveUrl: null,
    githubUrl: null,
    image: "/UW Pic 2.jpg",
    status: "University of Waterloo",
    size: "tall",
  },
  {
    title: "Shurplus",
    description:
      "Food rescue logistics platform connecting donors, volunteers, and food banks. AI agents handle inventory management, route optimization, and barcode-based expiry tracking. 3rd place at the NeoDev League Hackathon.",
    role: "Full-Stack Developer",
    technologies: ["Next.js", "AI Agents", "Computer Vision", "Barcode Scanning"],
    liveUrl: "https://shurplus.vercel.app",
    githubUrl: "https://github.com/Fyre-Aspect/ShurPlus-AI",
    videoUrl: "https://drive.google.com/file/d/1FZ8oS6N8X4uBfk2XLDgoTzGiVSs1T8UM/view",
    image: "/ShurPlus.png",
    status: "3rd Place - NeoDev",
    demoLabel: "View Demo",
    size: "tall",
  },
  {
    title: "Kindred",
    description:
      "Gamified, Duolingo-style plant and pet companion PWA. Point your camera at a plant or pet and Gemini 2.5 Flash identifies the species, scores its health 0-100, and returns personalised care tips. Daily care tracking, weekly photo health checks, streaks, and global leaderboards keep you coming back, and it works fully offline. Rebuilt solo from a scratched hackathon idea.",
    role: "Full-Stack Developer",
    technologies: ["Next.js", "TypeScript", "Gemini 2.5 Flash", "Firebase", "Three.js", "PWA", "Framer Motion"],
    liveUrl: "https://mykindred.vercel.app",
    githubUrl: "https://github.com/Fyre-Aspect/Kindred",
    image: "/Kindred.png",
    status: null,
    size: "wide",
  },
  {
    title: "Waypoint",
    description:
      "AI case memory platform for social workers built at Hack Canada. Voice ingestion turns field memos into structured notes, thread-scoped RAG isolates each client's data, and audio recaps brief workers between visits.",
    role: "Full-Stack Developer",
    technologies: ["Next.js", "TypeScript", "Auth0", "Supabase", "ElevenLabs", "Gemini", "Backboard.io"],
    liveUrl: "https://waypoint-taupe.vercel.app",
    githubUrl: "https://github.com/waypoint9404-ops/hackcanada",
    videoUrl: "https://www.youtube.com/watch?v=b7HLdGY1vIY&t=1s",
    image: "/Waypoint.png",
    status: "Top 7 - Hack Canada",
    size: "small",
  },
  {
    title: "LangLua",
    description:
      "Chrome extension + React dashboard built at EurekaHacks. Replaces words on any page with translations. Hover for ElevenLabs audio and Gemini-powered quizzes. Streak and LinguaCoins gamification across 10 languages.",
    role: "Full-Stack Developer",
    technologies: ["Chrome Extension MV3", "TypeScript", "React", "Gemini", "ElevenLabs", "Vite"],
    liveUrl: null,
    githubUrl: "https://github.com/Fyre-Aspect/LangLUI",
    image: "/Langlua.png",
    status: "EurekaHacks",
    size: "wide",
  },
  {
    title: "Tidal Tasks",
    description:
      "AI task management platform with real-time collaboration, project analytics, and automated workflows. Grew to a team of 25 and over 200 monthly active users at its peak. I led the mobile redesign and keep shipping features.",
    role: "Co-Founder & Developer",
    technologies: ["React", "TypeScript", "Firebase", "Gemini API", "Tailwind CSS"],
    liveUrl: "https://tidaltasks.app",
    githubUrl: null,
    image: "/Tidal Tasks.png",
    status: null,
    size: "wide",
  },
  {
    title: "Lyra Tutor AI",
    description:
      "AI teaching assistant built into Discord voice calls. Joins study sessions and answers questions in real time via dynamic API integration. Built in 36 hours at Hack the Valley 2025.",
    role: "Full-Stack Developer & Team Lead",
    technologies: ["TypeScript", "Discord API", "Next.js", "AI APIs"],
    liveUrl: "https://drive.google.com/file/d/13ddMZT3ef86wQq0UwaW_hvPqQTuHNiIc/view?usp=sharing",
    githubUrl: "https://github.com/Fyre-Aspect/LyraTutorAI",
    image: "/Tutor Bot.png",
    status: null,
    demoLabel: "Watch Demo",
    size: "tall",
  },
];
