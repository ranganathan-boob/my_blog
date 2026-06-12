import Link from "next/link";

/** 분야 필터 칩 바. active가 없으면 "전체"가 활성화됩니다. */
export function CategoryNav({
  categories,
  active,
}: {
  categories: string[];
  active?: string;
}) {
  if (categories.length === 0) return null;

  return (
    <nav className="mb-8 flex flex-wrap gap-2">
      <Chip href="/" label="전체" active={!active} />
      {categories.map((c) => (
        <Chip
          key={c}
          href={`/category/${encodeURIComponent(c)}`}
          label={c}
          active={active === c}
        />
      ))}
    </nav>
  );
}

function Chip({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={
        "rounded-full border px-3.5 py-1.5 text-sm transition-colors " +
        (active
          ? "border-foreground bg-foreground text-background"
          : "border-black/15 text-black/70 hover:border-foreground hover:text-foreground dark:border-white/20 dark:text-white/70")
      }
    >
      {label}
    </Link>
  );
}

/** 글에 붙는 분야 배지. asLink=true면 해당 분야 페이지로 이동합니다. */
export function CategoryBadge({
  category,
  asLink = false,
}: {
  category: string;
  asLink?: boolean;
}) {
  const className =
    "inline-block rounded-full bg-black/[0.06] px-2.5 py-0.5 text-xs font-medium text-black/60 dark:bg-white/10 dark:text-white/60";

  if (asLink) {
    return (
      <Link
        href={`/category/${encodeURIComponent(category)}`}
        className={className + " transition-colors hover:bg-black/10 dark:hover:bg-white/20"}
      >
        {category}
      </Link>
    );
  }
  return <span className={className}>{category}</span>;
}
