import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function AppLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2a10 10 0 0 0-10 10c0 3.33 1.67 6.33 4.2 8.08" />
      <path d="M12 22a10 10 0 0 0 10-10c0-3.33-1.67-6.33-4.2-8.08" />
      <path d="M22 12A10 10 0 0 0 4.03 9.4" />
      <path d="M2 12A10 10 0 0 0 19.97 14.6" />
      <path d="M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z" />
    </svg>
  );
}
