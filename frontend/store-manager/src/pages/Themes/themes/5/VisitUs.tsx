export const VisitUs = () => {
  const VISIT_OPTIONS = [
    {
      title: 'About Us',
      href: '/about',
    },
    {
      title: 'Programs',
      href: '/programs',
    },
    {
      title: 'Knowledge',
      href: '/knowledge',
    },
    {
      title: 'Impact',
      href: '/impact',
    },
    {
      title: 'Contact',
      href: '/contact',
    },
  ]

  return (
    <div className="my-6">
      <div className="flex items-center gap-4 mb-4">
        <h2 className="text-3xl font-semibold text-white">Visit Us</h2>
      </div>
      <div className="flex flex-col gap-2 mb-4">
        <p className="text-white/70 text-sm leading-relaxed">
          Seeing impact up close is a powerful experience. We welcome donors,
          partners, and volunteers to visit our team, explore our programs, and
          connect with the communities we serve.
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {VISIT_OPTIONS.map((option) => (
          <button
            key={option.title}
            className="flex items-center justify-between w-full p-4 bg-green-800 rounded-lg hover:bg-green-700 transition-colors"
            onClick={() => window.open(option.href, '_blank')}
          >
            <span className="text-white font-medium">{option.title}</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-white"
            >
              <path
                d="M4.16666 10H15.8333M15.8333 10L10.8333 5M15.8333 10L10.8333 15"
                stroke="currentColor"
                strokeWidth="1.67"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ))}
      </div>
    </div>
  )
}
