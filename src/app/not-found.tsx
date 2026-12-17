import { SiteChrome } from "@/components/SiteChrome";
import NotFoundContent from "./(site)/not-found";

// Unmatched URLs render outside the (site) group, so add the header/footer here.
export default function NotFound() {
  return (
    <SiteChrome>
      <NotFoundContent />
    </SiteChrome>
  );
}
