import { notFound } from "next/navigation";
import { isDevPreviewEnabled } from "@/lib/dev-preview";

export const dynamic = "force-dynamic";

export default function PreviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isDevPreviewEnabled()) {
    notFound();
  }
  return <>{children}</>;
}
