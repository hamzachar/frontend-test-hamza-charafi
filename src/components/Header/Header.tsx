"use client";

import React from "react";
import { HeaderWrapper, HeaderContent, Title, Subtitle } from "./Header.styles";

export function Header() {
  return (
    <HeaderWrapper>
      <HeaderContent>
        <Title>Newsletters</Title>
        <Subtitle>
          Dans cette page, vous retrouvez l'ensemble des newsletters des Echos
          et des marques satellites. Ainsi, vous pourrez découvrir toutes nos
          newsletters selon vos centres d'intérêts et gérer plus facilement
          l'inscription à vos newsletters.
        </Subtitle>
      </HeaderContent>
    </HeaderWrapper>
  );
}
