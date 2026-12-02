import { ProductShot } from "@/components/ui/ProductShot";

/**
 * A phone around a real phone-sized product screenshot (390×844 captures). Everything scales with the
 * frame's own width (container units), so it reads as a phone at any size: bezel and side buttons,
 * a status bar with the Dynamic Island, the full uncropped app screen, and the home indicator. The app's
 * header and tab bar sit inside the screen's safe areas instead of being clipped by the rounded corners.
 */
export function PhoneFrame({
  name,
  alt,
  time = "9:41",
  sizes = "220px",
  className = "",
}: {
  name: string;
  alt: string;
  time?: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`@container ${className}`}>
      <div className="relative rounded-[15cqw] bg-[#0b0f17] p-[3cqw] shadow-[0_0_0_1px_rgb(255_255_255/0.16),inset_0_0_0_1px_rgb(255_255_255/0.06),0_40px_80px_-24px_rgb(0_0_0/0.95),0_0_60px_-20px_rgb(10_210_238/0.35)]">
        {/* side buttons */}
        <span aria-hidden className="absolute -left-[1cqw] top-[24cqw] h-[8cqw] w-[1cqw] rounded-l-full bg-[#202a3a]" />
        <span aria-hidden className="absolute -left-[1cqw] top-[37cqw] h-[14cqw] w-[1cqw] rounded-l-full bg-[#202a3a]" />
        <span aria-hidden className="absolute -left-[1cqw] top-[54cqw] h-[14cqw] w-[1cqw] rounded-l-full bg-[#202a3a]" />
        <span aria-hidden className="absolute -right-[1cqw] top-[40cqw] h-[22cqw] w-[1cqw] rounded-r-full bg-[#202a3a]" />

        <div className="relative overflow-hidden rounded-[12cqw] bg-white">
          {/* status bar + Dynamic Island */}
          <div aria-hidden className="relative flex h-[12.5cqw] items-center justify-between px-[8cqw] pt-[1cqw] text-[3.9cqw] font-semibold text-[#0b0f17]">
            <span className="tabular-nums tracking-[-0.01em]">{time}</span>
            <span className="absolute left-1/2 top-[2.6cqw] h-[7.4cqw] w-[27cqw] -translate-x-1/2 rounded-full bg-[#0b0f17]" />
            <span className="flex items-center gap-[1.3cqw]">
              <svg viewBox="0 0 18 12" className="h-[2.9cqw] w-auto" fill="currentColor">
                <rect x="0" y="8" width="3" height="4" rx="1" />
                <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
                <rect x="10" y="3" width="3" height="9" rx="1" />
                <rect x="15" y="0" width="3" height="12" rx="1" />
              </svg>
              <svg viewBox="0 0 16 12" className="h-[2.9cqw] w-auto" fill="currentColor">
                <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.3-1.3A10.4 10.4 0 0 0 8 .4C5.2.4 2.6 1.5.7 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.6c1.3 0 2.5.5 3.5 1.3l1.3-1.3A6.8 6.8 0 0 0 8 4c-1.8 0-3.5.7-4.8 1.8l1.3 1.3c1-.8 2.2-1.3 3.5-1.3Zm0 3.6c.4 0 .8.1 1.1.4L8 11 6.9 9.8c.3-.3.7-.4 1.1-.4Z" />
              </svg>
              <svg viewBox="0 0 26 12" className="h-[2.9cqw] w-auto" fill="none">
                <rect x="0.5" y="0.5" width="22" height="11" rx="3" stroke="currentColor" strokeOpacity="0.4" />
                <rect x="2" y="2" width="16" height="8" rx="1.8" fill="currentColor" />
                <path d="M24 4v4c.8-.3 1.4-1.1 1.4-2S24.8 4.3 24 4Z" fill="currentColor" fillOpacity="0.4" />
              </svg>
            </span>
          </div>

          <ProductShot name={name} alt={alt} sizes={sizes} />

          {/* home indicator */}
          <div aria-hidden className="flex h-[7cqw] items-center justify-center bg-white">
            <span className="h-[1.3cqw] w-[34cqw] rounded-full bg-[#0b0f17]" />
          </div>
        </div>
      </div>
    </div>
  );
}
