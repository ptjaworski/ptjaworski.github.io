import {
  training_app__img,
  onlinestats__img,
  music_app_img,
  nolk_template_img,
  twitter_clone_img,
  twitter_clone_img__jpg,
  anydo_clone_img,
  music_app_img__jpg,
  anydo_clone_img__jpg,
  nolk_template_img__jpg,
  onlinestats__jpg,
  training_app__jpg,
  igplus__jpg,
  gpt__jpg,
  gallery__jpg,
  chesspro__jpg,
  lichesspro__jpg,
  spoplus__jpg,
  chessgame__jpg,
  igplus__img,
  gpt__img,
  gallery__img,
  chesspro__img,
  lichesspro__img,
  spoplus__img,
  chessgame__img,
  gwarda__jpg,
  matro__jpg,
  docu__jpg,
  gwarda__img,
  matro__img,
  docu__img,
  norithal__img,
  norithal__jpg,
  dohabit__jpg,
  dohabit__img,
  memento__jpg,
  memento__img,

} from "@/assets"; // in src directory because of <Image placeholder="blur"/>
import { StaticImageData } from "next/image";

export type Role = "design" | "development" | "documentation";
export type Colors = "GREEN" | "RED" | "PURPLE" | "BLUE" | "GRAY" | "NAVY"

export type Project = {
  id: string
  key: string,
  date: string,
  img: StaticImageData,
  img__jpg: StaticImageData,
  stack?: string[],
  source_url?: string,
  preview_url?: string,
  github_count?: number,
  roles: Role[],
  tone: Colors
}


export const Projects: Project[] = [

    {
    id: "3aa5099f-23ad-42a7-a545-340365938388",
    stack: ["Chrome", "Browser Extensions",  "Firefox", "Opera", "i18n", "Background Selection", ],
    date: "12 Jan 2025",
    key: "memento-extension",
    img: memento__img,
    img__jpg: memento__jpg,
    source_url: "https://github.com/ptjaworski/memento-extension/",
    preview_url: "https://weblxapplications.com/memento/",
    roles: ["design", "development"],
    tone: 'BLUE'
  },

  {
    id: "a79e04bc-4bf4-4d23-b23d-c2c8221a6180",
    key: "matro",
    date: "26 Feb 2024",
    img: matro__img,
    img__jpg: matro__jpg,
    stack: ["Open Source", "npmjs", "Web Accessibility", "UIKit", "React", "Vector Graphics", "Animations"],
    source_url: "https://github.com/matro-ui/matro-ui",
    preview_url: "https://matro-ui.github.io/docs/intro/",
    github_count: 6,
    roles: ["design", "development"],
    tone: 'GRAY'
  },
  {
    id: "sbbetb-l43b8r4b54e3f",
    key: "norithal-wordpress",
    date: "05 Jan 2025",
    img: norithal__img,
    img__jpg: norithal__jpg,
    stack: ["Wordpress",  "PHP", "JS", "Gulp", "Post CSS Modules", "Dark Mode"],
    source_url: "https://github.com/ptjaworski/NorithalCV/",
    // preview_url: "https://github.com/ptjaworski/NorithalCV/",
    roles: ["design", "development"],
    tone: 'GREEN'
  },
  {
    id: "6034b3c5-a218-4169-a807-e0684d40213f",
    key: "dohabit-app",
    date: "14 Oct 2024",
    img: dohabit__img,
    img__jpg: dohabit__jpg,
    stack: ["React Native", "iOS", "Android", "Graphs", "Tablet Support"],
    source_url: "https://github.com/ptjaworski/doHabit/",
    preview_url: "https://weblxapplications.com/dohabit/",
    roles: ["design", "development"],
    tone: 'BLUE'
  },
  {
    id: "0879fbd9078adfb0a7dfb908",
    stack: ["Gulp", "JavaScript", "Mobile-first Design", "SVG", "Lotify", "Vector Animations"],
    key: "nolk-mobile-first",
    date: "22 Jun 2022",
    img: nolk_template_img,
    img__jpg: nolk_template_img__jpg,
    source_url: "https://github.com/ptjaworski/nolk-mobile-first/",
    preview_url: "/nolk-mobile-first/",
    roles: ["development"],
    tone: 'GRAY'
  },






  {
    id: "db64-be4dbf8r8b54e3f",
    key: "gpt-4-cli",
    date: "14 Mar 2023",
    img: gpt__img,
    img__jpg: gpt__jpg,
    stack: ["Python", "Selenium", "Pipelines", "Automation"],
    source_url: "https://github.com/ptjaworski/gpt4_selenium/",
    // preview_url: "https://github.com/ptjaworski/gpt4_selenium/",
    github_count: 6,
    roles: ["development", "documentation"],
    tone: 'NAVY'
  },
  // {
  //   id: "db64-betnrwnrt45v4gn",
  //   key: "lc",
  //   date: "27.08.2023",
  //   img: lichesspro__img,
  //   img__jpg: lichesspro__jpg,
  //   stack: ["Chrome", "MS Egde", "Firefox", "Extension"],
  //   source_url: "https://github.com/chesshelper/lichesshelper/",
  //   preview_url: "https://weblxapplications.com/lc/",
  //   roles: ["design", "development"],
  //   tone: "NAVY"
  // },
  // {
  //   id: "d0c97369-e345-4759-a619-0520d4e58275",
  //   key: "rn-draggable",
  //   date: "28.02.2024",
  //   img: draglist__img,
  //   img__jpg: draglist__jpg,
  //   stack: ["React Native", "iOS", "Android", "Web", "npmjs"],
  //   source_url: "https://github.com/ptjaworski/react-native-drag-n-drop-everywhere",
  //   preview_url:
  //     "https://www.npmjs.com/package/react-native-drag-n-drop-everywhere",
  //   roles: ["design", "development"],
  //   tone: "NAVY"
  // },
  // {
  //   id: "8fc7da5b-799a-4415-b0ef-f2633b0e55a6",
  //   key: "amazon-asin",
  //   date: "10.01.2024",
  //   img: gwarda__img,
  //   img__jpg: gwarda__jpg,
  //   stack: ["Amazon", "Research", "Chrome", "Firefox"],
  //   source_url: "https://github.com/ptjaworski/gwardaapp_amazon",
  //   preview_url: "https://github.com/ptjaworski/gwardaapp_amazon",
  //   roles: ["design", "development"],
  //   tone: 'GRAY'
  // },

  // {
  //   id: "dbf0-beqr0b890eq9r8b98",
  //   date: "26.04.2022",
  //   key: "music-app",
  //   img: music_app_img,
  //   img__jpg: music_app_img__jpg,
  //   stack: ["AudioSession API", "React", "RWD"],
  //   source_url: "https://github.com/ptjaworski/music-app",
  //   preview_url: "/music-app/",
  //   roles: ["design", "development"]
  // },
  // {
  //   id: "d0c97369-e345-4759-a619-0520d4e58274",
  //   date: "28.02.2024",
  //   key: "docu",
  //   img: docu__img,
  //   img__jpg: docu__jpg,
  //   stack: ["webpack", "React", "npmjs"],
  //   source_url: "https://github.com/ptjaworski/docusaurus-plugin-fix-react",
  //   preview_url:
  //     "https://www.npmjs.com/package/docusaurus-plugin-fix-react",
  //   roles: ["design", "development"]
  // },
  // {
  //   id: "db64-be46b8rht53f",
  //   key: "gallery",
  //   date: "14.04.2024",
  //   img: gallery__img,
  //   img__jpg: gallery__jpg,
  //   stack: ["JavaScript", "CSS", "Parallax"],
  //   source_url: "https://github.com/ptjaworski/parallax-gallery/",
  //   preview_url: "https://codepen.io/ptjaworski/pen/poxyvrg/",
  //   roles: ["design", "development"],
  //   tone: 'GRAY'
  // },
  {
    id: "dbbetb-e46b8r8b54e3f",
    key: "igp",
    date: "12 Nov 2024",
    img: igplus__img,
    img__jpg: igplus__jpg,
    stack: ["Browser Extensions", "i18n", "Firefox for Android", "Chrome", "MS Egde",  "Opera"],
    source_url: "https://github.com/ptjaworski/igplus-extension/",
    preview_url: "https://weblxapplications.com/igp/",
    github_count: 38,
    roles: ["design", "development"],
    tone: 'RED'
  },
  {
    id: "db64-rt46b8r8b543f",
    key: "spotify-extension",
    date: "23 Oct 2025",
    img: spoplus__img,
    img__jpg: spoplus__jpg,
    stack: ["Browser Extensions", "i18n", "Customization", "Gulp", "State Management", "Advanced CSS"],
    source_url: "https://github.com/ptjaworski/spoplus-extension/",
    preview_url: "https://weblxapplications.com/sp/",
    roles: ["design", "development"],
    github_count: 14,
    tone: 'GREEN'
  },
  // {
  //   id: "db64-be46bmyr8b54egf",
  //   key: "chesshelper-extension",
  //   date: "02.08.2023",
  //   img: chesspro__img,
  //   img__jpg: chesspro__jpg,
  //   stack: ["Open-source", "Browser Extension", "Customization", "Gulp"],
  //   source_url: "https://github.com/chesshelper/chesshelper",
  //   preview_url: "https://weblxapplications.com/ch/",
  //   roles: ["design", "development"]
  // },
  // {
  //   id: "db64-be46b8r8b54e3f",
  //   key: "training-peaks",
  //   date: "27.06.2022",
  //   img: training_app__img,
  //   img__jpg: training_app__jpg,
  //   source_url: "https://github.com/ptjaworski/training-peaks/",
  //   roles: ["design", "development"]
  // },
  // {
  //   id: "dbf0-beqr56b8r8brbe5l",
  //   key: "os",
  //   date: "02.04.2022",
  //   img: onlinestats__img,
  //   img__jpg: onlinestats__jpg,
  //   preview_url: "https://tgmetrics.com",
  //   source_url:
  //     "https://github.com/123-develop/is-online-telegram-frontend/",
  //   roles: ["design", "development"]
  // },
  // {
  //   id: "fbd07wavab0987erab709adb",
  //   key: "anydo",
  //   date: "12.09.2022",
  //   img: anydo_clone_img,
  //   img__jpg: anydo_clone_img__jpg,
  //   stack: ["JWT Auth", "RWD"],
  //   source_url: "https://github.com/ptjaworski/anydo",
  //   preview_url: "/anydo/",
  //   roles: ["design", "development"]
  // },
  // {
  //   id: "db64-betnrgn-ntrt44v4gn",
  //   key: "chessgame",
  //   date: "16.08.2023",
  //   img: chessgame__img,
  //   img__jpg: chessgame__jpg,
  //   source_url: "https://github.com/ptjaworski/chess_game/",
  //   preview_url: "/chess_game/",
  //   roles: ["design", "development"]
  // },
  // {
  //   id: "fadb0978a8f90b7986da0968",
  //   date: "02.07.2021",
  //   img: twitter_clone_img,
  //   img__jpg: twitter_clone_img__jpg,
  //   source_url: "https://github.com/ptjaworski/reactTS-twitter",
  //   preview_url: null,
  // roles: ["design", "development"] 
  // },
];