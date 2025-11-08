export default function NotFound() {
  return (
    <div
      style={{ backgroundImage: 'url(not_found.png)' }}
      className="h-screen w-full bg-no-repeat bg-contain bg-center flex items-center justify-center flex-col gap-3"
    >
      <p className="text-primary font-bold text-9xl">404</p>
      <p className="font-bold text-2xl">
        We couldn’t find what you are looking for.
      </p>
    </div>
  )
}
