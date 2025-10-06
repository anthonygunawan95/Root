import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  formatIDR,
} from '@setia/ui'
import { useEarningsState } from '../hooks/useEarningsState'
import { CheckCircleIcon } from 'lucide-react'
import Lottie from 'lottie-react'
import ConfettiAnimation from '../../../../public/confetti.json'

export const WithdrawalSuccessPopup = () => {
  const {
    withdrawalSuccessPopupVisible,
    setWithdrawalSuccessPopupVisible,
    withdrawnBalance: balance,
  } = useEarningsState()

  return (
    <Dialog
      open={withdrawalSuccessPopupVisible}
      onOpenChange={setWithdrawalSuccessPopupVisible}
    >
      <DialogContent className="max-w-[400px] h-[250px]">
        <div className="relative h-full w-full flex flex-col justify-between">
          <Lottie
            animationData={ConfettiAnimation}
            autoplay={true}
            loop={true}
            className="absolute top-0 left-0 w-full h-full z-10"
          />
          <div className="h-full z-20">
            <div className="flex items-center justify-center">
              <CheckCircleIcon className="text-[#039855] fill-[#D1FADF]" />
            </div>
            <DialogHeader>
              <DialogTitle className="text-xl text-center">
                Congratulation!
              </DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-2 items-center justify-center">
              <p className="text-gray-500">Your fund are on the way.</p>
              <p className="text-4xl text-primary-300 font-bold">
                {formatIDR(balance)}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2 items-center justify-center mt-4 z-20">
            <Button
              variant="primary"
              className="w-full rounded-full max-w-[170px]"
              size="lg"
              onClick={() => setWithdrawalSuccessPopupVisible(false)}
            >
              HOORAY!
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
