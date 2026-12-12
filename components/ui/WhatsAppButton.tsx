"use client";

import { buildWhatsAppLink } from "@/lib/site-config";

interface Props {
  message?: string;
  className?: string;
  children?: React.ReactNode;
  floating?: boolean;
}

/** Renders nothing if NEXT_PUBLIC_WHATSAPP_NUMBER is not configured, rather
 *  than invent a business phone number. */
export default function WhatsAppButton({
  message = "Hi, I'm interested in M J Real Estates properties.",
  className = "",
  children,
  floating = false,
}: Props) {
  const href = buildWhatsAppLink(message);
  if (!href) return null;

  if (floating) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform hover:scale-105 sm:bottom-7 sm:right-7"
      >
        <svg viewBox="0 0 32 32" fill="currentColor" className="h-7 w-7">
          <path d="M16.004 2.667c-7.364 0-13.333 5.97-13.333 13.333 0 2.353.615 4.56 1.692 6.475L2.667 29.333l7.045-1.848a13.26 13.26 0 0 0 6.292 1.6h.006c7.364 0 13.333-5.969 13.333-13.333S23.368 2.667 16.004 2.667Zm0 24.381h-.005a11.03 11.03 0 0 1-5.625-1.542l-.404-.24-4.18 1.096 1.117-4.077-.263-.418a11.02 11.02 0 0 1-1.69-5.866c0-6.095 4.96-11.054 11.055-11.054 2.953 0 5.73 1.152 7.818 3.242a10.98 10.98 0 0 1 3.235 7.82c0 6.095-4.96 11.039-11.058 11.039Zm6.064-8.272c-.332-.166-1.966-.97-2.271-1.081-.305-.111-.527-.166-.748.166-.222.333-.86 1.081-1.054 1.303-.194.222-.388.25-.72.084-.333-.167-1.405-.518-2.676-1.65-.989-.883-1.657-1.973-1.851-2.306-.194-.333-.021-.513.146-.679.15-.149.333-.388.5-.583.166-.194.221-.333.332-.555.111-.222.055-.416-.028-.583-.083-.166-.748-1.803-1.025-2.47-.27-.648-.544-.56-.748-.57l-.637-.012c-.222 0-.583.083-.888.416-.305.333-1.165 1.139-1.165 2.776s1.192 3.22 1.358 3.442c.166.222 2.347 3.584 5.687 5.026.794.343 1.413.548 1.896.701.797.253 1.522.218 2.095.132.639-.095 1.966-.804 2.243-1.58.277-.776.277-1.441.194-1.58-.083-.138-.305-.222-.637-.389Z" />
        </svg>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
