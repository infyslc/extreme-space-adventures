import Image from "next/image";
import { photo } from "@/lib/content";

type Props = {
  id: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  alt?: string;
  quality?: number;
};

export function Photo({ id, sizes, className, priority, fill, alt, quality = 78 }: Props) {
  const p = photo(id);
  const text = alt ?? p.alt;
  const common = {
    src: p.src,
    sizes,
    className,
    priority,
    quality,
    placeholder: "blur" as const,
    blurDataURL: p.blur,
  };
  if (fill) return <Image {...common} alt={text} fill />;
  return <Image {...common} alt={text} width={p.width} height={p.height} />;
}
