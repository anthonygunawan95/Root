import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  formatIDR,
  Label,
  RadioGroup,
  RadioGroupItem,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@setia/ui'
import { useEarningsState } from '../hooks/useEarningsState'
import { InfoIcon } from 'lucide-react'

export const WithdrawalPopup = () => {
  const {
    withdrawalPopupVisible,
    setWithdrawalPopupVisible,
    balance,
    withdrawalType,
    setWithdrawalType,
    instantWithdrawalFee,
    setWithdrawalSuccessPopupVisible,
  } = useEarningsState()

  return (
    <Dialog
      open={withdrawalPopupVisible}
      onOpenChange={setWithdrawalPopupVisible}
    >
      <DialogContent className="max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="text-xl text-center">Pay Out</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-2 items-center justify-center">
          <p className="text-4xl text-primary-300 font-bold">
            {formatIDR(balance)}
          </p>
          <p className="text-gray-500">To be deposited into BCA 54****1936</p>
        </div>
        <div className="">
          <p className="text-gray-500 mb-2">Type</p>
          <RadioGroup
            value={withdrawalType}
            onValueChange={setWithdrawalType}
            className="flex flex-col gap-1"
          >
            <div className="flex flex-row items-center justify-between">
              <div className="flex flex-row gap-1 items-center">
                <RadioGroupItem value="regular" id="regular" />
                <Label htmlFor="regular" className="text-base">
                  Regular
                </Label>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <InfoIcon className="w-4 h-4 text-white fill-gray-500" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>
                        Disbursement will take one working day to process
                        (weekdays only)
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <p className="font-semibold">Free</p>
            </div>
            <div className="flex flex-row items-center justify-between">
              <div className="flex flex-row gap-1 items-center">
                <RadioGroupItem value="instant" id="instant" />
                <Label htmlFor="instant" className="text-base">
                  Instant
                </Label>
              </div>
              <p className="font-semibold">
                Fee {formatIDR(instantWithdrawalFee)}
              </p>
            </div>
          </RadioGroup>
        </div>
        <div className="flex flex-row gap-2 mt-4">
          <Button
            variant="outline"
            className="w-full rounded-full bg-neutral-200 border-0"
            size="lg"
            onClick={() => setWithdrawalPopupVisible(false)}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            className="w-full rounded-full"
            size="lg"
            onClick={() => {
              setWithdrawalSuccessPopupVisible(true)
              setWithdrawalPopupVisible(false)
            }}
          >
            Pay Out
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
