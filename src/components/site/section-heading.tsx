import { Badge } from "@/components/ui/badge";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Badge>{eyebrow}</Badge>
      <h2 className="mt-4 font-serif text-3xl leading-tight text-[--foreground] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-[--foreground-muted] sm:text-lg">
        {description}
      </p>
    </div>
  );
}
