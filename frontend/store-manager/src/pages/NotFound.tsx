import { Button } from '@setia/ui'
import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div
      style={{ backgroundImage: 'url(/img/not_found.png)' }}
      className="h-screen w-full bg-no-repeat bg-contain bg-center flex items-center justify-center flex-col gap-3"
    >
      <p className="text-primary font-bold text-9xl">404</p>
      <p className="font-bold text-2xl">
        We couldn’t find what you are looking for.
      </p>
      <Button
        onClick={() => navigate('/')}
        className="px-5 py-2.5 bg-green-700 rounded-[39px] flex justify-center items-center gap-1"
      >
        <div className="text-center justify-start text-stone-50 text-sm font-semibold leading-normal">
          BACK AT HOME
        </div>
      </Button>
    </div>
  )
}
