import React from "react";
import { UserProvider } from "@/context/UserContext";
import { Header } from "@/components/Header";
import { NewsletterList } from "@/components/NewsletterList";
import { getCurrentUser } from "@/actions/user.actions";
import { getNewslettersBySite } from "@/actions/newsletter.actions";

export default async function Page() {
  // Fetch data in parallel using Promise.all ( simulation of server-side data fetching )
  const [user, newslettersBySite] = await Promise.all([
    getCurrentUser(),
    getNewslettersBySite(),
  ]);

  return (
    <UserProvider user={user}>
      <Header />
      <NewsletterList newslettersBySite={newslettersBySite} />
    </UserProvider>
  );
}
