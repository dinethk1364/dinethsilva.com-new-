import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import {
  FiArrowLeft,
  FiCalendar,
  FiClock,
  FiFileText,
  FiImage,
} from "react-icons/fi";
import type { ArticleItem } from "../../(components)/Articles/Articles";
import Footer from "../../(components)/Footer/Footer";
import articlesData from "../../data/articles.json";
import "./ArticleDetails.css";
import ArticleShare from "../../(components)/ArticleShare/ArticleShare";

interface PageProps {
  params: Promise<{ id: string }>;
}

const formatMarkdown = (lines: string[]) =>
  lines.reduce((acc, line, idx) => {
    if (idx === 0) return line;
    const prev = lines[idx - 1];
    const isList = /^\s*([-*+]|\d+\.)\s+/.test(line);
    const prevIsList = /^\s*([-*+]|\d+\.)\s+/.test(prev);
    return acc + (isList && prevIsList ? "\n" : "\n\n") + line;
  }, "");

export function generateStaticParams() {
  return (articlesData as ArticleItem[]).map((article) => ({
    id: article.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const article = (articlesData as ArticleItem[]).find((a) => a.id === id);

  if (!article) {
    return {
      title: "404 - Page Not Found",
      description: "The article you are looking for does not exist.",
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      url: `/articles/${article.id}/`,
      ...(article.image
        ? { images: [{ url: article.image, alt: article.title }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      ...(article.image ? { images: [article.image] } : {}),
    },
  };
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { id } = await params;
  const article = (articlesData as ArticleItem[]).find((a) => a.id === id);

  if (!article) {
    notFound();
  }

  return (
    <>
      <main className="article-detail-page">
        <div className="innerWidth article-detail-container">
          <Link href="/articles" className="article-detail-back">
            <FiArrowLeft size={15} />
            <span>Back to Articles</span>
          </Link>

          <article className="article-detail-card">
            <div className="article-detail-media">
              {article.image ? (
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 900px"
                  loading="eager"
                  className="article-detail-image"
                />
              ) : (
                <div
                  className="article-detail-media-placeholder"
                  aria-hidden="true"
                >
                  <FiImage size={36} />
                  <span>Preview coming soon</span>
                </div>
              )}
            </div>

            <div className="article-detail-header">
              <span className="article-detail-eyebrow">&lt;article /&gt;</span>
              <h1 className="primaryText article-detail-title">
                {article.title}
              </h1>

              <div className="article-detail-meta">
                <span>
                  <FiCalendar size={14} />
                  {article.date}
                </span>
                <span>
                  <FiClock size={14} />
                  {article.readTime}
                </span>
              </div>
            </div>

            <div className="article-detail-tags">
              {article.tags.map((tag) => (
                <span key={tag} className="article-detail-tag">
                  {tag}
                </span>
              ))}
            </div>

            <section className="article-detail-content">
              {article.content.length > 0 ? (
                <div className="article-markdown">
                  <ReactMarkdown>
                    {formatMarkdown(article.content)}
                  </ReactMarkdown>
                </div>
              ) : (
                <div className="article-detail-placeholder">
                  <FiFileText size={28} />
                  <span>Full article coming soon.</span>
                </div>
              )}
            </section>
            <ArticleShare
              title={article.title}
              url={`https://dinethsilva.com/articles/${article.id}/`}
            />
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
