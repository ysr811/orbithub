import { Suspense } from "react";
import { notFound } from "next/navigation";
import { docsList, getDocBySlug, getDocContent, getAdjacentDocs } from "@/data/docs";
import ArticleView from "@/features/decs/components/ArticleView";
import ArticleSkeleton from "@/features/decs/components/ArticleSkeleton";

export function generateStaticParams() {
  return docsList.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return {};

  return {
    title: `${doc.title} | Orbit Platform`,
    description: doc.description,
  };
}

async function DocContent({ params }) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();

  const content = getDocContent(doc.fileName);
  if (!content) notFound();

  const { prevDoc, nextDoc } = getAdjacentDocs(slug);

  return (
    <ArticleView
      doc={doc}
      content={content}
      prevDoc={prevDoc}
      nextDoc={nextDoc}
    />
  );
}

export default function DocArticlePage({ params }) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <DocContent params={params} />
    </Suspense>
  );
}
