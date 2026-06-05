import Image from "next/image";

export default function CoachingCard() {
  return (
    <div
      className="w-full flex flex-row items-center justify-between gap-3 md:gap-4 p-5 md:pt-[25px] md:px-[26px] md:pb-[24px]"
      style={{
        minHeight: 143,
        backgroundColor: "var(--coaching-card-bg)",
        borderRadius: 32,
        transition: "background-color 0.3s ease, color 0.3s ease",
      }}
    >
      {/* Left content */}
      <div className="flex flex-col gap-1.5 md:gap-2!">
        {/* Duration tag */}
        <div
          className="flex items-center gap-[5px] self-start"
          style={{
            backgroundColor: "var(--coaching-tag-bg)",
            borderRadius: 999,
            paddingLeft: 11,
            paddingRight: 11,
            paddingTop: 3,
            paddingBottom: 3,
            transition: "background-color 0.3s ease",
          }}
        >
          <Image
            src="/images/icons/icon-clock.svg"
            alt=""
            width={10}
            height={10}
            style={{
              filter: "var(--coaching-icon-filter)",
              transition: "filter 0.3s ease",
            }}
          />
          <span
            className="font-medium"
            style={{
              fontSize: 13,
              color: "var(--coaching-tag-text)",
              letterSpacing: "-0.01em",
              transition: "color 0.3s ease",
            }}
          >
            60mins
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-semibold text-[18px] md:text-[24px] leading-[1.2]"
          style={{
            letterSpacing: "-0.015em",
            color: "var(--coaching-title-color)",
            transition: "color 0.3s ease",
          }}
        >
          Book a 1:1 coaching session
        </h3>

        {/* Subtitle */}
        <p
          className="text-[12px] md:text-[15px] leading-snug"
          style={{
            letterSpacing: "-0.01em",
            color: "var(--coaching-subtitle-color)",
            opacity: "var(--coaching-subtitle-opacity)",
            transition: "color 0.3s ease",
          }}
        >
          Mentorship • Portfolio/CV review • Mock interview
        </p>
      </div>

      {/* Book button */}
      <a
        href="https://calendar.app.google/jRrveRTWPjJVrvPd9"
        target="_blank"
        className="flex flex-row items-center justify-center gap-1.5 md:gap-2 shrink-0 hover:opacity-90 transition-opacity w-[93px] md:w-[119px] h-[92px] md:h-[94px] rounded-3xl"
        style={{
          backgroundColor: "var(--coaching-button-bg)",
          transition: "background-color 0.3s ease",
        }}
      >
        <Image
          src="/images/icons/icon-video2.svg"
          alt=""
          width={28}
          height={28}
          className="w-5 h-5 md:w-7 md:h-7"
          style={{
            filter: "var(--coaching-icon-white-filter)",
            transition: "filter 0.3s ease",
          }}
        />
        <span
          className="font-medium text-[14px] md:text-[16px]"
          style={{
            letterSpacing: "-0.01em",
            color: "var(--coaching-button-text)",
            transition: "color 0.3s ease",
          }}
        >
          Book
        </span>
      </a>
    </div>
  );
}