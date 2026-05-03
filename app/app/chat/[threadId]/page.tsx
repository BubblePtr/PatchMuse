import { ChatWorkspace } from "@/components/chat-workspace";

export default async function ChatThreadPage({ params }: { params: Promise<{ threadId: string }> }) {
  const { threadId } = await params;
  return <ChatWorkspace threadId={threadId} />;
}
