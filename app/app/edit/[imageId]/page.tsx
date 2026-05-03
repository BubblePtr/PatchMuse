import { EditorWorkspace } from "@/components/editor-workspace";

export default async function EditImagePage({ params }: { params: Promise<{ imageId: string }> }) {
  const { imageId } = await params;
  return <EditorWorkspace imageId={imageId} />;
}
