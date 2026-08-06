import {
  FileText,
  Image as ImageIcon,
  Video,
  Archive,
  AppWindow,
  File as FileIconLucide,
  type LucideProps,
} from "lucide-react";
import type { FileCategory } from "@/types/file";
import { cn } from "@/lib/utils";

const ICON_BY_CATEGORY: Record<FileCategory, typeof FileText> = {
  document: FileText,
  image: ImageIcon,
  video: Video,
  archive: Archive,
  program: AppWindow,
  other: FileIconLucide,
};

const COLOR_BY_CATEGORY: Record<FileCategory, string> = {
  document: "text-[#2563EB]",
  image: "text-[#22C55E]",
  video: "text-[#F59E0B]",
  archive: "text-[#666666]",
  program: "text-[#2563EB]",
  other: "text-[#666666]",
};

interface FileIconProps extends Omit<LucideProps, "ref"> {
  category: FileCategory;
}

/** Consistent-stroke-width Lucide icon, colored subtly by file category. */
export function FileIcon({ category, className, ...props }: FileIconProps) {
  const Icon = ICON_BY_CATEGORY[category];
  return (
    <Icon
      strokeWidth={1.75}
      className={cn(COLOR_BY_CATEGORY[category], className)}
      {...props}
    />
  );
}
