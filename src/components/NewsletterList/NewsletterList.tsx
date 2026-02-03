"use client";

import React from "react";
import { NewslettersBySite } from "@/types";
import { NewsletterCard } from "@/components/NewsletterCard";
import {
  Container,
  SiteSection,
  SiteTitle,
  NewsletterGrid,
} from "./NewsletterList.styles";

interface NewsletterListProps {
  newslettersBySite: NewslettersBySite;
}

export function NewsletterList({ newslettersBySite }: NewsletterListProps) {
  const sites = Object.keys(newslettersBySite).sort();

  return (
    <Container>
      {sites.map((site) => (
        <SiteSection key={site}>
          <SiteTitle>{site}</SiteTitle>
          <NewsletterGrid>
            {newslettersBySite[site].map((newsletter) => (
              <NewsletterCard key={newsletter.id} newsletter={newsletter} />
            ))}
          </NewsletterGrid>
        </SiteSection>
      ))}
    </Container>
  );
}
