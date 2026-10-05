import Image from "next/image";
import { site } from "@/lib/site";

export default function Logo({
  size = 48,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/logo.png"
      alt={`${site.name} logo`}
      width={400}
      height={500}
      priority
      className={`mix-blend-multiply ${className}`}
      style={{ height: size, width: "auto" }}
    />
  );
}