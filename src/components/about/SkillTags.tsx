import Image from "next/image";

const skills = [
  { name: "AI Innovation", icon: "/images/icons/ai.svg" },
  { name: "User Research", icon: "/images/icons/search.svg" },
  { name: "Product Design", icon: "/images/icons/Vector.svg" },
  { name: "Motion Design", icon: "/images/icons/reel.svg" },
  { name: "Product Strategy", icon: "/images/icons/sandbox.svg" },
  { name: "Agile Scrum Management", icon: "/images/icons/bedge.svg" },
  { name: "High Fidelity Prototyping", icon: "/images/icons/mobile.svg" },
  { name: "Design Critique Facilitation", icon: "/images/icons/users-three.svg" },
];

export default function SkillTags() {
  return (
    <div className="flex flex-wrap gap-[10px]">
      {skills.map((skill, index) => (
        <div
          key={`${skill.name}-${index}`}
          className="flex items-center gap-[8px] rounded-full px-4! py-2!"
          style={{ backgroundColor: "var(--theme-bg-deep)" }}
        >
          <Image
            src={skill.icon}
            alt=""
            width={16}
            height={16}
            className="hidden md:block"
            style={{ filter: "brightness(0) invert(1)" }}
          />
          <span
            className="text-[16px] font-normal leading-[24px] tracking-[0.1px]"
            style={{ color: "var(--theme-skill-tag-text)" }}
          >
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  );
}