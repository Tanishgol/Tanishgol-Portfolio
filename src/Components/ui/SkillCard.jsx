import {
  BiLogoCss3,
  BiLogoGit,
  BiLogoHtml5,
  BiLogoJavascript,
  BiLogoNodejs,
  BiLogoReact,
  BiLogoRedux,
  BiLogoTailwindCss,
} from "react-icons/bi";
import { FaBootstrap, FaJava, FaPython } from "react-icons/fa6";
import { DiMongodb } from "react-icons/di";
import { RiNextjsFill } from "react-icons/ri";
import { SiExpress, SiGithub } from "react-icons/si";
import { TbBrandCpp, TbFileTypePdf } from "react-icons/tb";
import { HiOutlineShieldCheck } from "react-icons/hi2";
import { MdOutlineSecurity } from "react-icons/md";
import { HiOutlineCode } from "react-icons/hi";

const iconMap = {
  html: BiLogoHtml5,
  css: BiLogoCss3,
  javascript: BiLogoJavascript,
  "javascript-lang": BiLogoJavascript,
  bootstrap: FaBootstrap,
  react: BiLogoReact,
  redux: BiLogoRedux,
  tailwind: BiLogoTailwindCss,
  nextjs: RiNextjsFill,
  node: BiLogoNodejs,
  express: SiExpress,
  mongodb: DiMongodb,
  git: BiLogoGit,
  github: SiGithub,
  java: FaJava,
  python: FaPython,
  cpp: TbBrandCpp,
  jspdf: TbFileTypePdf,
  "secure-systems": HiOutlineShieldCheck,
  networks: MdOutlineSecurity,
  risk: HiOutlineShieldCheck,
  "secure-apps": MdOutlineSecurity,
};

export default function SkillCard({ skill }) {
  const Icon = iconMap[skill.id];

  return (
    <li className="flex items-center gap-3 rounded-2xl border border-line bg-bg px-3 py-3">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-xl text-accent">
        {Icon ? <Icon aria-hidden="true" /> : <HiOutlineCode aria-hidden="true" />}
      </span>
      <span className="text-sm font-semibold text-ink">{skill.label}</span>
    </li>
  );
}
