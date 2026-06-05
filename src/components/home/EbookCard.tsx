import Image from "next/image";

export default function EbookCard() {
  return (
    <div
      className="w-full flex overflow-hidden"
      style={{
        minHeight: 204,
        borderRadius: 32,
      }}
    >
      {/* Left: thumbnail */}
      <div
        className="w-1/2 flex items-center justify-center"
        style={{
          backgroundColor: "#000000",
          borderTopLeftRadius: 32,
          borderBottomLeftRadius: 32,
        }}
      >
        <Image
          src="/images/coaching-thumb1.png"
          alt="E-book thumbnail"
          width={110}
          height={140}
          quality={80}
          className="object-contain"
          style={{ maxHeight: "100%" }}
        />
      </div>

      {/* Right: details */}
      <div
        className="w-1/2 flex flex-col justify-between"
        style={{
          backgroundColor: "var(--theme-bg-card)",
          borderTopRightRadius: 32,
          borderBottomRightRadius: 32,
          padding: 24,
        }}
      >
        <div className="flex flex-col gap-[8px]">
          {/* E-BOOK tag */}
          <div
            className="self-start flex items-center"
            style={{
              backgroundColor: "var(--theme-bg-deep)",
              borderRadius: 999,
              paddingLeft: 12,
              paddingRight: 12,
              paddingTop: 4,
              paddingBottom: 4,
            }}
          >
            <span
              className="font-semibold"
              style={{
                fontSize: 12,
                color: "var(--theme-ebook-tag-text)",
              }}
            >
              E-BOOK
            </span>
          </div>

          {/* Title */}
          <h3
            className="font-semibold"
            style={{
              fontSize: 16,
              lineHeight: "20px",
              color: "var(--theme-text)",
            }}
          >
            The Effective Product Designer, 27 Lessons on Impact
          </h3>
        </div>

        <div className="flex flex-col gap-[8px]">
          {/* Price */}
          <span
            className="font-semibold"
            style={{
              fontSize: 16,
              letterSpacing: "-0.01em",
              color: "var(--theme-text)",
            }}
          >
            $50.00
          </span>

          {/* Buy button */}
          <a
            href="#"
            className="flex items-center justify-center gap-[8px] w-full"
            style={{
              backgroundColor: "var(--theme-ebook-buy-bg)",
              borderRadius: 999,
              height: 40,
            }}
          >
            <Image
              src="/images/icons/icon-cart.svg"
              alt=""
              width={16}
              height={16}
              style={{ filter: "var(--theme-icon-filter-white)" }}
            />
            <span
              className="font-medium"
              style={{ fontSize: 16, color: "var(--theme-ebook-buy-text)" }}
            >
              Buy now
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
