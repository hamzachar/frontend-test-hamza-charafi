"use client";

import styled from "styled-components";
import { mediaQuery } from "@/styles/mediaQueries";

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.lg}
    ${({ theme }) => theme.spacing.xxl};

  ${mediaQuery.mobile(`
    padding: 0 ${({ theme }) => theme.spacing.md}
      ${({ theme }) => theme.spacing.xl};
  `)}
`;

export const SiteSection = styled.section`
  margin-bottom: ${({ theme }) => theme.spacing.xxl};

  &:last-child {
    margin-bottom: 0;
  }
`;

export const SiteTitle = styled.h2`
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 1.2rem;
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  padding-bottom: ${({ theme }) => theme.spacing.sm};
  border-bottom: 3px solid ${({ theme }) => theme.colors.primary};
  display: inline-block;
`;

export const NewsletterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};

  ${mediaQuery.mobile(`
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.md};
  `)}
`;
