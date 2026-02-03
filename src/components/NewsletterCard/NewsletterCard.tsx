"use client";

import React from "react";
import { Newsletter } from "@/types";
import { useUser } from "@/context/UserContext";
import { canAccessNewsletter, getCtaLabel } from "@/utils/newsletter.utils";
import { Button } from "@/components/Button";
import {
  Card,
  ImageWrapper,
  Image,
  Content,
  Description,
} from "./NewsletterCard.styles";

interface NewsletterCardProps {
  newsletter: Newsletter;
}

export function NewsletterCard({ newsletter }: NewsletterCardProps) {
  const { user } = useUser();
  const hasAccess = canAccessNewsletter(user, newsletter);
  const ctaLabel = getCtaLabel(hasAccess);

  const handleClick = () => {
    console.log(`${ctaLabel} clicked for:`, newsletter.title);
    // Subscription logic here
  };

  return (
    <Card>
      <ImageWrapper>
        <Image src={newsletter.image} alt={newsletter.title} loading="lazy" />
      </ImageWrapper>
      <Content>
        <Description>{newsletter.description}</Description>
        <Button
          variant={hasAccess ? "primary" : "secondary"}
          onClick={handleClick}
        >
          {ctaLabel}
        </Button>
      </Content>
    </Card>
  );
}
