import type { CoverSource } from './cover';
import type { TileShape } from './projects';

export type AchievementItem = CoverSource & {
  title: string;
  description: string;
  date: string;
  growthAspect: string;
  /** Tile size on the achievements grid. Each category should fill its rows. */
  shape: TileShape;
  link?: string;
  linkLabel?: string;
};

export interface AchievementCategory {
  category: string;
  description: string;
  items: AchievementItem[];
}

export const achievements: AchievementCategory[] = [
  {
    category: 'Competitions & Grants',
    description: 'Where the work placed, and who backed it',
    items: [
      {
        title: 'STEAM ICAC 2026, 2nd Place in Computer Science',
        description:
          'Presented a saliency-aware video codec to judges at Hart House, University of Toronto (May 28 and 29). It uses YOLOv8, optical flow and spectral residual analysis to find what matters in surveillance footage, then replaces the rest with a learned background before H.265 compression. The result was an 81% smaller 1080p clip with a saliency-weighted PSNR of 34.76 dB.',
        date: '2026',
        image: '/Certificate Steam.png',
        growthAspect: '2nd Place',
        shape: 'big',
      },
      {
        title: 'FIRST Tech Challenge, Innovate Award',
        description:
          'Won by our rookie team, 37081, at the 2026 to 2027 Waterloo Qualifier. The award goes to a robot with a creative, original design that works reliably. I worked on turret ideas in CAD and the bearings that let it rotate.',
        date: '2026',
        image: '/FTC Robot.jpg',
        growthAspect: 'Innovate Award',
        shape: 'tall',
      },
      {
        title: 'MechMania, 1st of 12 Teams',
        description:
          'Went undefeated through a full ladder tournament with an automated puck-shooting robot. Led the conveyor belt concept and the wireless controller build.',
        date: '2026',
        image: '/Mechmania.jpg',
        growthAspect: '1st Place',
        shape: 'wide',
      },
      {
        title: 'Salvo, $1,000 Youth Creativity Fund Grant',
        description:
          'Funding for our drone water rescue prototype, approved in September 2026.',
        date: '2026',
        image: '/Salvo Life Ring.jpg',
        growthAspect: 'Grant',
        shape: 'small',
      },
      {
        title: 'Tidal Tasks, $1,000 Youth Creativity Fund Grant',
        description:
          'Funding for our AI task management startup, approved in January 2026.',
        date: '2026',
        mark: '$1,000',
        growthAspect: 'Grant',
        shape: 'small',
      },
      {
        title: 'NeoDev League Hackathon, 3rd Place',
        description:
          'Built Shurplus, a food rescue logistics app that connects donors, volunteers and food banks, with AI agents handling inventory and routing.',
        date: '2025',
        image: '/ShurPlus.png',
        growthAspect: '3rd Place',
        shape: 'wide',
      },
      {
        title: 'Hack Canada, Top 7 Overall',
        description:
          'Built Waypoint, an AI case memory tool for social workers, over one weekend. Placed in the general track.',
        date: '2026',
        image: '/Waypoint.png',
        growthAspect: 'Top 7',
        shape: 'small',
      },
      {
        title: 'Hack the Valley IX, Lyra AI Study Bot',
        description:
          'Built a Discord study bot with voice recognition in 36 hours.',
        date: '2025',
        image: '/Lyra Bot.jpg',
        growthAspect: 'Hackathon',
        shape: 'wide',
        link: 'https://www.linkedin.com/feed/update/urn:li:activity:7381078715910479872',
        linkLabel: 'LinkedIn',
      },
    ],
  },
  {
    category: 'Academics',
    description: 'Coursework, contests and math outside the classroom',
    items: [
      {
        title: 'IB Programme Candidate',
        description:
          'International Baccalaureate student at Cameron Heights Collegiate Institute, graduating in 2027.',
        date: '2023 to Present',
        mark: 'IB',
        growthAspect: 'IB',
        shape: 'wide',
      },
      {
        title: 'CEMC Math Contests & Sir Isaac Newton Exam',
        description:
          'Wrote the Pascal, Cayley, Fermat and Euclid math contests, plus the SIN physics exam, all run by the University of Waterloo.',
        date: '2024 to 2026',
        mark: 'CEMC',
        growthAspect: 'Math & Physics',
        shape: 'small',
      },
      {
        title: 'Fermat Mathematics Contest, 101/150',
        description:
          'Scored 101 out of 150, close to the Distinction threshold. Run by the CEMC at the University of Waterloo.',
        date: '2026',
        mark: '101',
        growthAspect: 'Math',
        shape: 'small',
      },
      {
        title: 'Gauss Math Competition, Distinction',
        description:
          'Earned distinction in the Gauss contest, run by the CEMC at the University of Waterloo.',
        date: '2023',
        mark: 'Gauss',
        growthAspect: 'Distinction',
        shape: 'small',
      },
      {
        title: 'Byron-Germain Math Contest, Distinction',
        description: 'Certificate of distinction from Mathematica in Grade 4.',
        date: '2019',
        image: '/Gauss Math.jpg',
        growthAspect: 'Distinction',
        shape: 'small',
      },
    ],
  },
  {
    category: 'Leadership & Community',
    description: 'Research, organizing and volunteer work',
    items: [
      {
        title: 'University of Waterloo Geotechnical Lab',
        description:
          'Spent 120 hours preparing and testing soil samples for a clay barrier study, running heat conduction and stress-strain tests and analyzing the results in MATLAB.',
        date: '2024 to 2026',
        image: '/UW Pic 2.jpg',
        growthAspect: 'Research',
        shape: 'tall',
      },
      {
        title: 'Hack the 6ix, 100 Volunteer Hours',
        description:
          'Event logistics for a Toronto student hackathon, including an overnight shift with the organizing team.',
        date: '2026',
        mark: '100 hrs',
        growthAspect: 'Volunteer',
        shape: 'wide',
      },
      {
        title: 'Badminton Intramural, Organizer',
        description:
          'Ran a two-week lunch tournament for about 24 doubles teams.',
        date: '2026',
        mark: '24 teams',
        growthAspect: 'Leadership',
        shape: 'small',
      },
      {
        title: '200+ Volunteer Hours',
        description:
          'Across a campus food program, an animal shelter, a university office and a student hackathon.',
        date: '2023 to Present',
        image: '/KW Humane.png',
        growthAspect: 'Volunteer',
        shape: 'small',
      },
      {
        title: 'Distro, Campus Food Program',
        description:
          'Moved goods, restocked and handed out food to students at the Laurier campus. This is where the idea for Shurplus came from.',
        date: '2023',
        image: '/Distro.jpg',
        growthAspect: 'Volunteer',
        shape: 'wide',
      },
      {
        title: 'HTML Completion Course',
        description: 'Early web training in semantic HTML and accessibility.',
        date: '2024',
        image: '/HTML.png',
        growthAspect: 'Certified',
        shape: 'small',
      },
    ],
  },
  {
    category: 'Athletics',
    description: 'Badminton, tennis and time in the pool',
    items: [
      {
        title: 'WCSSAA Boys Doubles Badminton, 5th of 32',
        description:
          'Placed 5th of 32 teams at the county championship and was named a CWOSSA substitute.',
        date: '2025',
        image: '/wcssaa.png',
        growthAspect: 'Badminton',
        shape: 'wide',
      },
      {
        title: 'WCSSAA Tennis Singles, 7th Place',
        description: 'Senior boys singles, with a 2-0 match record.',
        date: '2025',
        mark: '7th',
        growthAspect: 'Tennis',
        shape: 'small',
      },
      {
        title: 'Falcon Badminton Invitational, 4th Place',
        description: 'Tournament-level doubles.',
        date: '2023',
        image: '/Falcon Badminton.jpg',
        growthAspect: 'Badminton',
        shape: 'small',
      },
      {
        title: 'Swimming Levels & Lifeguard Training',
        description:
          'Finished my swim levels and started lifeguard training. CPR and full lifeguard certification are still in progress.',
        date: '2024',
        image: '/Swimming.jpg',
        growthAspect: 'Swimming',
        shape: 'wide',
      },
    ],
  },
];
