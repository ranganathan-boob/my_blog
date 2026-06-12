import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * 마크다운 문자열을 렌더링합니다.
 * - remark-gfm: 표, 취소선, 체크박스, 자동 링크 등 GitHub 문법 지원
 * - raw HTML은 기본적으로 이스케이프되어 XSS에 안전합니다.
 * 스타일은 Tailwind Typography(`prose`)로 적용됩니다.
 */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose prose-neutral max-w-none dark:prose-invert prose-pre:bg-black/5 dark:prose-pre:bg-white/10">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}
