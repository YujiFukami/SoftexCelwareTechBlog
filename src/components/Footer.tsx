import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-auto">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/logo-footer.png"
              alt="Softex Celware"
              width={489}
              height={72}
              className="h-5 w-auto"
            />
            <p className="text-xs text-gray-500 mt-1">
              Excel VBA・GAS・Webアプリ開発で業務を自動化
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link prefetch={false}
              href="/learn"
              className="text-xs text-blue-600 hover:text-blue-700 transition-colors"
            >
              学ぶ
            </Link>
            <Link prefetch={false}
              href="/articles"
              className="text-xs text-blue-600 hover:text-blue-700 transition-colors"
            >
              記事
            </Link>
            <Link prefetch={false}
              href="/knowledge-flow"
              className="text-xs text-blue-600 hover:text-blue-700 transition-colors"
            >
              知識資産化
            </Link>
            <Link prefetch={false}
              href="/cases"
              className="text-xs text-blue-600 hover:text-blue-700 transition-colors"
            >
              開発事例
            </Link>
            <Link prefetch={false}
              href="/terms"
              className="text-xs text-blue-600 hover:text-blue-700 transition-colors"
            >
              用語集
            </Link>
            <Link prefetch={false}
              href="/about"
              className="text-xs text-blue-600 hover:text-blue-700 transition-colors"
            >
              About
            </Link>
            <a
              href="https://www.softex-celware.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 hover:text-blue-700 transition-colors"
            >
              公式サイト
            </a>
          </div>
        </div>
        <p className="text-center text-xs text-gray-400 mt-6">
          &copy; {new Date().getFullYear()} Softex Celware. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
