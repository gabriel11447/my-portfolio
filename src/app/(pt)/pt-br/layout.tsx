import { metadataFor, Shell } from "@/app/shell";
import { pt } from "@/i18n/pt";

export const metadata = metadataFor(pt);
export { viewport } from "@/app/shell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell copy={pt}>{children}</Shell>;
}
