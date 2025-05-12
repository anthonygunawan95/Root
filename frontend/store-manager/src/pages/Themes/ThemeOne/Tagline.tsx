export const Tagline = ({ text }: { text: string }) => {
  return (
    <p className="text-lg text-center mb-8">
      focused on{' '}
      <span className="underline underline-offset-2 pacifico">{text}</span>
    </p>
  )
}
