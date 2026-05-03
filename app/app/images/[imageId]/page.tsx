import { ImageDetailContent } from "@/components/app-pages";

export default async function ImageDetailPage({ params }: { params: Promise<{ imageId: string }> }) {
  const { imageId } = await params;
  return <ImageDetailContent imageId={imageId} />;
}
