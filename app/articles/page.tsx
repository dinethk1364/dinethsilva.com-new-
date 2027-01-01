import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { ArticleCard, ArticleItem } from "../(components)/Articles/Articles";
import ScrollReveal from "../(components)/ScrollReveal/ScrollReveal";
import articlesData from "../data/articles.json";
import "./articlesPage.css";
import Footer from "../(components)/Footer/Footer";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Notes, guides, and things I've learned across web development and systems.",
};

export default function ArticlesPage() {
  const allArticles = articlesData as ArticleItem[];

  return (
    <>
      <main className="articles-page paddings">
        <div className="innerWidth flexColCenter articles-page-container">
          <ScrollReveal>
            <div className="flexColCenter articles-page-header">
              <Link
                href="/#articles"
                className="flexStart magnetic articles-back-link"
              >
                <FiArrowLeft size={15} />
                <span>Back to Home</span>
              </Link>
              <h1 className="primaryText articles-page-heading">
                All Articles
              </h1>
              <p className="secondaryText articles-page-subheading">
                Technical notes, tutorials, and lessons learned while building.
              </p>
            </div>
          </ScrollReveal>

          <div className="articles-page-grid">
            {allArticles.map((article, idx) => (
              <ScrollReveal key={article.id} delay={idx * 60}>
                <ArticleCard article={article} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
