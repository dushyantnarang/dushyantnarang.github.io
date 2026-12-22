export function MyaAvatar({ className = "" }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}mya-avatar.png`}
      alt=""
      className={`rounded-full object-cover ${className}`}
    />
  )
}
