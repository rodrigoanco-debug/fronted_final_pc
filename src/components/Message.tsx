interface MessageProps {
  type: 'error' | 'success'
  text: string
}

function Message({ type, text }: MessageProps) {
  const styles =
    type === 'error'
      ? 'border-red-200 bg-red-50 text-red-700'
      : 'border-green-200 bg-green-50 text-green-700'

  return <p className={`rounded border px-3 py-2 text-sm ${styles}`}>{text}</p>
}

export default Message
