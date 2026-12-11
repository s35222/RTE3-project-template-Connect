import { ChatBubble } from '../ui/ChatBubble'

export function ChatBubbleDemo() {
  return (
    <div className='flex max-w-150 flex-col gap-8 pb-4'>
      <ChatBubble variant='me' meta='Ty · 14:02' className='self-end'>
        Cześć! Mogę podesłać portfolio?
      </ChatBubble>
      <ChatBubble variant='author' meta='Jan · 14:05'>
        Jasne, wrzuć link.
      </ChatBubble>
    </div>
  )
}
