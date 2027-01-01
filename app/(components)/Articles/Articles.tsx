import Link from "next/link";
import Image from "next/image";
import { FiArrowRight, FiCalendar, FiClock, FiFileText } from "react-icons/fi";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import articlesData from "../../data/articles.json";
import "./Articles.css";

export interface ArticleItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image?: string;
  tags: string[];
  content: string[];
  featured?: boolean;
}

export function ArticleCard({ article }: { article: ArticleItem }) {
  return (
    <article className="article-card">
      <div className="article-card-media">
        {article.image ? (
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 820px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="article-card-image"
          />
        ) : (
          <div className="article-card-placeholder" aria-hidden="true">
            <FiFileText size={28} />
            <span>Preview coming soon</span>
          </div>
        )}
      </div>

      <div className="article-card-body">
        <h3 className="article-card-title">{article.title}</h3>

        <div className="flexStart article-card-meta">
          <span className="flexStart">
            <FiCalendar size={12} />
            {article.date}
          </span>
          <span className="flexStart">
            <FiClock size={12} />
            {article.readTime}
          </span>
        </div>

        <p className="secondaryText article-card-excerpt">{article.excerpt}</p>

        <div className="article-card-tags">
          {article.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="article-card-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="article-card-footer">
          <Link href={`/articles/${article.id}`} className="article-view-more">
            <span>View More</span>
            <FiArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Articles() {
  const featuredArticles = (articlesData as ArticleItem[])
    .filter((a) => a.featured)
    .slice(0, 3);

  return (
    <section id="articles" className="articles-section paddings">
      <div className="innerWidth flexColCenter articles-container">
        <ScrollReveal>
          <div className="flexColCenter articles-header">
            <span className="articles-eyebrow">&lt;ARTICLES /&gt;</span>
            <h2 className="primaryText articles-heading">Featured Articles</h2>
            <p className="secondaryText articles-subheading">
              Notes, guides, and things I&apos;ve learned while exploring
              full-stack web development, systems, and tooling.
            </p>
          </div>
        </ScrollReveal>

        <div className="articles-grid">
          {featuredArticles.map((article, idx) => (
            <ScrollReveal key={article.id} delay={idx * 60}>
              <ArticleCard article={article} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={120}>
          <Link
            href="/articles"
            className="flexStart magnetic articles-more-btn"
          >
            <span>View More Articles</span>
            <FiArrowRight size={15} />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
