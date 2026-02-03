import { User, Newsletter } from "@/types";

export function canAccessNewsletter(
  user: User,
  newsletter: Newsletter,
): boolean {
  // If newsletter has no subscription requirements, everyone can access
  if (newsletter.subscriptions.length === 0) {
    return true;
  }

  // Check if user has at least one of the required subscriptions
  return newsletter.subscriptions.some((sub) =>
    user.subscriptions.includes(sub),
  );
}

export function getCtaLabel(hasAccess: boolean): string {
  return hasAccess ? "S'inscrire" : "S'abonner";
}
