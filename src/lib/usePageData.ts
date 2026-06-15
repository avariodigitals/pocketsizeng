import { useState, useEffect } from "react";
import { getPages, defaultPages, type PageData, type PageSection, type PageContentField } from "./pageData";
import { getPosts, type BlogPost } from "./blogData";

export function usePageData(slug: string): PageData {
  const def = defaultPages.find((p) => p.slug === slug || p.id === slug) ?? defaultPages[0];
  const [page, setPage] = useState<PageData>(def);

  useEffect(() => {
    const pages = getPages();
    const found = pages.find((p) => p.slug === slug || p.id === slug);
    // eslint-disable-next-line
    if (found) setPage(found);
  }, [slug]);

  return page;
}

export function getField(
  page: PageData | null | undefined,
  sectionKey: string,
  fieldKey: string
): string {
  if (!page) return "";
  const section = page.sections.find((s: PageSection) => s.key === sectionKey);
  if (!section) return "";
  const field = section.fields.find((f: PageContentField) => f.key === fieldKey);
  return field?.value ?? "";
}

export function getListField(
  page: PageData | null | undefined,
  sectionKey: string,
  fieldKey: string
): string[] {
  const value = getField(page, sectionKey, fieldKey);
  if (!value) return [];
  return value.split(",").map((s) => s.trim()).filter(Boolean);
}

export function useBlogPosts(): BlogPost[] {
  const [posts] = useState<BlogPost[]>(() => getPosts());
  return posts;
}
