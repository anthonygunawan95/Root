export const Tagline = ({ text }: { text: string }) => {
  return (
    <div className="px-7 py-3 mt-4 bg-black/40 rounded-full outline outline-2 outline-offset-[-2px] outline-stone-50 inline-flex justify-center items-center gap-2">
      <div className="text-center justify-start text-stone-50 text-lg font-semibold leading-loose">
        {text}
      </div>
    </div>
  )
}
