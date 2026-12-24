import { metadataFor, Shell } from "@/app/shell";
import { en } from "@/i18n/en";

export const metadata = metadataFor(en);
export { viewport } from "@/app/shell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell copy={en}>{children}</Shell>;
}
