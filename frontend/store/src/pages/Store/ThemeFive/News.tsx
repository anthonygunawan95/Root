export const News = () => {
  const NEWS = [
    {
      thumbnail: '/news-1.png',
      title: "From Palm to Purpose: A Farmer Cooperative's Bioeconomy Leap",
      date: '10 Jun 2025',
      description:
        'A farmer cooperative in Indonesia is transforming their palm oil production into a bioeconomy model, creating sustainable livelihoods and preserving local ecosystems.',
    },
    {
      thumbnail: '/news-2.png',
      title: 'Youth-led Urban Transition Lab in Bandung',
      date: '10 Jun 2025',
      description:
        'A farmer cooperative in Indonesia is transforming their palm oil production into a bioeconomy model, creating sustainable livelihoods and preserving local ecosystems.',
    },
    {
      thumbnail: '/news-3.png',
      title: 'Restoring Peatlands, Rebuilding Trust',
      date: '10 Jun 2025',
      description:
        'A farmer cooperative in Indonesia is transforming their palm oil production into a bioeconomy model, creating sustainable livelihoods and preserving local ecosystems.',
    },
    {
      thumbnail: '/news-4.png',
      title: 'Village Finance Reform Through Behavioral Insights',
      date: '10 Jun 2025',
      description:
        'A farmer cooperative in Indonesia is transforming their palm oil production into a bioeconomy model, creating sustainable livelihoods and preserving local ecosystems.',
    },
  ]
  return (
    <div className="my-6">
      <div className="flex items-center gap-4 mb-4">
        <h2 className="text-3xl font-semibold text-white">Stories of change</h2>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {NEWS.map((news) => (
          <div className="flex flex-col gap-2" key={news.title}>
            <img
              src={news.thumbnail}
              alt={news.title}
              className="w-full aspect-[1.31] object-cover rounded-2xl"
            />
            <div className="flex flex-col gap-1">
              <p className="text-white/70 text-xs">{news.date}</p>
              <h3 className="text-xs font-semibold text-white">{news.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
