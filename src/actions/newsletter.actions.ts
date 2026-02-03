"use server";

import { NEWSLETTER_ITEMS } from "@/mocks/newsletters";
import { Newsletter, NewslettersBySite } from "@/types";

export async function getNewsletters(): Promise<Newsletter[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return NEWSLETTER_ITEMS;
}

export async function getNewslettersBySite(): Promise<NewslettersBySite> {
  const newsletters = await getNewsletters();

  // Group by site name (DEN, DAN, etc...)
  return newsletters.reduce((acc, newsletter) => {
    const siteName = newsletter.site;
    if (!acc[siteName]) {
      acc[siteName] = [];
    }
    acc[siteName].push(newsletter);
    return acc;
  }, {} as NewslettersBySite);
}
