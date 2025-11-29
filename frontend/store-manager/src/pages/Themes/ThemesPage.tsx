import { ROUTES } from '@/constants/routes'
import { useStoreThemes } from '@/hooks'
import { useWhoami } from '@/hooks/auth/useWhoami'
import {
  Oauth_Users,
  ProductStatus,
  Store_Products,
  Store_Stores,
  StoreThemeFragment,
} from '@/queries/generated/graphql'
import { Button, classNames } from '@setia/ui'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ThemeOne from './ThemeOne'
import { ThemeTwo } from './ThemeTwo'
import {
  template_fundraising,
  template_products,
  template_qa,
  template_tips,
} from './data'
import { template_calendar } from './data'
import { useStore } from '@/features/store/hooks'
import { ThemeThree } from './themes/3/ThemeThree'
import { ThemeFour } from './themes/4/ThemeFour'
import { ThemeFive } from './themes/5/ThemeFive'

export const ThemesPage = () => {
  const { data } = useWhoami()

  // themes
  const {
    getStoreThemes,
    loading: themesLoading,
    error,
    data: themes,
    updateTheme,
    updateThemeLoading,
  } = useStoreThemes()

  useEffect(() => {
    getStoreThemes()
  }, [])

  // navigation
  const navigate = useNavigate()

  const [themeId, setThemeId] = useState<string | null>(null)
  const selectedTheme = useMemo(
    () => themes?.store_theme.find((theme) => theme.ID.toString() === themeId),
    [themes, themeId]
  )

  // store
  const { store, storeLoading } = useStore()
  const isUsed = useMemo(() => {
    return store?.themeID === selectedTheme?.ID
  }, [store, selectedTheme])
  console.log('store: ', store)

  // active products
  const activeProducts = useMemo(() => {
    return store?.products?.filter((val) => val.status === ProductStatus.Active)
  }, [store?.products])

  // products
  const products = useMemo(
    () => activeProducts?.filter((val) => val.type === 'content'),
    [activeProducts]
  )
  const displayProducts = products?.length === 0 ? template_products : products

  // fundraising
  const fundraising = useMemo(
    () => activeProducts?.find((val) => val.type === 'fundraising'),
    [activeProducts]
  )
  const displayFundraising = fundraising || template_fundraising
  console.log('displayFundraising: ', displayFundraising)

  // tips
  const tip = useMemo(
    () => activeProducts?.find((val) => val.type === 'tips'),
    [activeProducts]
  )
  const displayTip = tip || template_tips

  // qna
  const qa = useMemo(
    () => activeProducts?.find((val) => val.type === 'qa'),
    [activeProducts]
  )
  const displayQa = qa || template_qa

  // calendar
  const calendar = useMemo(
    () => activeProducts?.find((val) => val.type === 'calendar'),
    [activeProducts]
  )
  const displayCalendar = calendar || template_calendar

  const disabledThemeId = [5]

  // button disabled
  const buttonLoading = storeLoading || themesLoading || updateThemeLoading
  const buttonDisabled = isUsed || buttonLoading

  if (themesLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <div className="h-full w-full">
      {/** Header */}
      <div className="py-4 px-6 w-full flex flex-row items-center justify-between">
        <div className="flex flex-col gap-0">
          <h2 className="text-xl font-normal text-foreground mb-1">
            Hey {data?.whoami.fullName},
          </h2>
          <h2 className="text-2xl font-semibold text-foreground">
            Which themes do you
          </h2>
          <h2 className="text-2xl font-semibold text-foreground">like?</h2>
        </div>
      </div>

      {/** Themes selection */}
      <div className="p-6 relative flex flex-row gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 ">
          {themes?.store_theme
            .filter((theme) => !disabledThemeId.includes(theme.ID))
            .map((theme) => (
              <ThemeItem
                key={theme.ID}
                theme={theme}
                onClick={() => {
                  setThemeId(theme.ID.toString())
                }}
                selectedThemeId={themeId}
              />
            ))}
        </div>

        {/** Preview */}
        <div
          className={classNames(
            'min-w-[420px] p-6 bg-gray-200 rounded-3xl inline-flex flex-col justify-start items-center gap-6 overflow-hidden top-6 h-fit sticky',
            themeId ? '' : 'opacity-0'
          )}
        >
          <div className="self-stretch inline-flex justify-between items-start">
            <div className="flex flex-row items-center justify-between w-full">
              <p className="justify-start text-zinc-800 text-xl font-bold leading-9">
                Preview
              </p>
              <Button
                variant="primary"
                className="rounded-full"
                disabled={buttonDisabled}
                onClick={() => {
                  if (selectedTheme) {
                    updateTheme(store?.ID, selectedTheme.ID.toString())
                  }
                }}
                loading={buttonLoading}
              >
                {buttonLoading
                  ? 'Loading...'
                  : buttonDisabled
                  ? '✓ Used'
                  : 'Use for free'}
              </Button>
            </div>
            <div
              className={classNames(
                'h-9 p-0.5 bg-gray-300 rounded-lg flex justify-start items-start',
                'hidden'
              )}
            >
              {/** Desktop view button */}
              <div className="self-stretch p-2.5 bg-gray-300 rounded-md flex justify-center items-center gap-1 cursor-pointer hover:bg-stone-200">
                <div className="w-4 h-4 relative overflow-hidden">
                  <div className="w-3.5 h-2.5 left-[1.33px] top-[2px] absolute outline outline-[1.50px] outline-offset-[-0.75px] outline-neutral-800"></div>
                  <div className="w-1.5 h-0 left-[5.33px] top-[14px] absolute outline outline-[1.50px] outline-offset-[-0.75px] outline-neutral-800"></div>
                  <div className="w-0 h-[2.67px] left-[8px] top-[11.33px] absolute outline outline-[1.50px] outline-offset-[-0.75px] outline-neutral-800"></div>
                </div>
              </div>

              {/** Mobile view button */}
              <div className="self-stretch p-2.5 bg-stone-50 rounded-md flex justify-center items-center gap-1 cursor-pointer">
                <div className="w-4 h-4 relative overflow-hidden">
                  <div className="w-2.5 h-3.5 left-[3.33px] top-[1.33px] absolute outline outline-[1.50px] outline-offset-[-0.75px] outline-neutral-800"></div>
                  <div className="w-[0.01px] h-0 left-[8px] top-[12px] absolute outline outline-[1.50px] outline-offset-[-0.75px] outline-neutral-800"></div>
                </div>
              </div>
            </div>
          </div>

          {/** Mobile live preview */}
          <div className="w-full aspect-[1/2] rounded-3xl max-w-[420px] max-h-[600px] h-[600px] overflow-auto bg-white">
            {themeId === '1' && (
              <ThemeOne
                store={store as Store_Stores}
                fundraising={displayFundraising as Store_Products}
                tips={displayTip as Store_Products}
                qa={displayQa as Store_Products}
                calendar={displayCalendar as Store_Products}
                products={displayProducts as Store_Products[]}
                user={store?.user as Oauth_Users}
              />
            )}
            {themeId === '2' && (
              <ThemeTwo
                store={store as Store_Stores}
                fundraising={displayFundraising as Store_Products}
                tips={displayTip as Store_Products}
                qa={displayQa as Store_Products}
                calendar={displayCalendar as Store_Products}
                products={displayProducts as Store_Products[]}
                user={store?.user as Oauth_Users}
              />
            )}
            {themeId === '3' && <ThemeThree />}
            {themeId === '4' && <ThemeFour />}
            {themeId === '5' && <ThemeFive />}
          </div>
        </div>
      </div>
    </div>
  )
}

const ThemeItem = ({
  theme,
  onClick,
  selectedThemeId,
}: {
  theme: StoreThemeFragment
  onClick: () => void
  selectedThemeId: string | null
}) => {
  return (
    <div onClick={onClick}>
      {/** image */}
      <div
        className={classNames(
          ' aspect-[1/1.75] relative rounded-3xl overflow-hidden group cursor-pointer hover:opacity-80 duration-300',
          selectedThemeId === theme.ID.toString()
            ? 'border-4 border-primary'
            : ''
        )}
      >
        <img
          src={`/themes/${theme.ID}-thumbnail.webp`}
          className="group-hover:-translate-y-[12.5%] transition-all duration-1000 ease-in-out"
        />
      </div>

      {/** description */}
      <div className="flex flex-col gap-0 mt-3">
        <p className="font-semibold text-xl">{theme.name}</p>
        <p className="text-sm text-gray-500">Free · General</p>
      </div>
    </div>
  )
}
