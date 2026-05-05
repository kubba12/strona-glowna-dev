import { redirect } from "next/navigation";

type OldOfferDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function OldOfferDetailPage({
  params
}: OldOfferDetailPageProps) {
  const { slug } = await params;

  redirect(`/uslugi/${slug}`);
}
