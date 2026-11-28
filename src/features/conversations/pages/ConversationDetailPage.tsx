import { Link, useParams } from "react-router-dom";
import { useConversationMessages } from "../hooks/useMessages";
import { useConversation } from "../hooks/useConversations";
export default function ConversationDetailPage() {
  const id = Number(useParams().id); const conversation = useConversation(id); const messages = useConversationMessages(id);
  if (conversation.isLoading || messages.isLoading) return <p className="p-6">Loading conversation…</p>;
  if (conversation.isError || !conversation.data) return <p role="alert" className="p-6 text-destructive">{conversation.error?.message ?? "Conversation not found."}</p>;
  return <section className="space-y-5 p-6"><header><Link to="/conversations" className="text-sm underline">← Conversations</Link><h1 className="mt-3 text-2xl font-semibold">{conversation.data.title}</h1><p className="text-sm text-muted-foreground">{conversation.data.summary}</p></header>
    {messages.isError ? <p role="alert" className="text-destructive">{messages.error.message}</p> : !messages.data?.length ? <p className="rounded-lg border p-5 text-sm text-muted-foreground">No messages found.</p> : <div className="space-y-3">{messages.data.map(message => <article key={message.id} className="rounded-lg border p-4"><div className="mb-2 flex justify-between text-xs text-muted-foreground"><span className="font-semibold uppercase">{message.role}</span><span>{new Date(message.created_at).toLocaleString()}</span></div><p className="whitespace-pre-wrap text-sm">{message.content}</p>{message.status !== "completed" && <p className="mt-2 text-xs text-muted-foreground">Status: {message.status}</p>}</article>)}</div>}
  </section>;
}
