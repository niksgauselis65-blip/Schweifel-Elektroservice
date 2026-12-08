import { Redirect } from "@/components/redirect";

// Alte URL der bisherigen Website – leitet weiter, damit Google-Links und Lesezeichen funktionieren.
export const metadata = { robots: { index: false } };

export default function Page() {
  return <Redirect to="/kontakt/#anfahrt" />;
}
