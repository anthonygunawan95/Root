import { TextFormField } from '@setia/ui'

export default function LinkForm() {
  return (
    <div className="self-stretch p-6 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-gray-200 space-y-4 overflow-hidden">
      <div className="self-stretch justify-start text-zinc-800 text-xl font-bold leading-9">
        What’s inside?
      </div>
      <div className="self-stretch flex flex-col justify-start items-start">
        <div className="w-96 h-6 justify-start text-zinc-800 text-base font-semibold leading-relaxed">
          List key places for audience to visit
        </div>
        <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
          Include links for your audience to explore. Rearrange them later.
        </div>
      </div>

      <TextFormField
        name="url"
        label="Add Your Links"
        width="full"
        required
        placeholder="https://brandsite.com/myproject"
      />
    </div>
  )
}
