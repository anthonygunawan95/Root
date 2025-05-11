import { ROUTES } from '@/constants/routes'
import { useStoreThemes } from '@/hooks'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  classNames,
} from '@setia/ui'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ThemeOne from './ThemeOne'
import {
  Oauth_Users,
  Store_Products,
  Store_Stores,
} from '@/queries/generated/graphql'
import { template_calendar, template_products, template_qa } from './data'
import { template_fundraising, template_tips } from './data'
import { ThemeTwo } from './ThemeTwo'
import { useStore } from '@/features/store/hooks'

export const ThemeDetailsPage = () => {
  const { themeId } = useParams()
  console.log('themeId: ', themeId)
  const {
    data: themes,
    loading: themesLoading,
    getStoreThemes,
    updateTheme,
    updateThemeLoading,
    updateThemeError,
  } = useStoreThemes()
  useEffect(() => {
    getStoreThemes()
  }, [])
  const selectedTheme = useMemo(
    () => themes?.store_theme.find((theme) => theme.ID.toString() === themeId),
    [themes, themeId]
  )
  const navigate = useNavigate()

  // store
  const { store, storeLoading } = useStore()
  const isUsed = useMemo(() => {
    return store?.themeID === selectedTheme?.ID
  }, [store, selectedTheme])

  // products
  const products = useMemo(
    () =>
      store?.products?.filter(
        (val) => val.status === 'active' && val.type === 'content'
      ),
    [store?.products]
  )
  const displayProducts = products?.length === 0 ? template_products : products
  console.log('displayProducts: ', displayProducts)

  // fundraising
  const fundraising = useMemo(
    () => store?.products?.find((val) => val.type === 'fundraising'),
    [store?.products]
  )
  const displayFundraising = fundraising || template_fundraising

  // tips
  const tip = useMemo(
    () => store?.products?.find((val) => val.type === 'tips'),
    [store?.products]
  )
  const displayTip = tip || template_tips

  // qna
  const qa = useMemo(
    () => store?.products?.find((val) => val.type === 'qa'),
    [store?.products]
  )
  const displayQa = qa || template_qa

  // calendar
  const calendar = useMemo(
    () => store?.products?.find((val) => val.type === 'calendar'),
    [store?.products]
  )
  const displayCalendar = calendar || template_calendar

  // button disabled
  const buttonLoading = storeLoading || themesLoading || updateThemeLoading
  const buttonDisabled = isUsed || buttonLoading

  // selected image
  const images = [
    '/themes/1/1.png',
    '/themes/1/2.png',
    '/themes/1/3.png',
    '/themes/1/4.png',
    '/themes/1/5.png',
  ]
  const [selectedImage, setSelectedImage] = useState(images[0])

  if (!selectedTheme) {
    return <div>Theme not found</div>
  }

  return (
    <div className="h-full w-full py-4">
      {/** Header */}
      <div className="py-4 px-6 w-full flex flex-row items-center justify-between max-w-[1160px]">
        {/** Title */}
        <div className="flex flex-col gap-2">
          <h2 className="self-stretch justify-center text-zinc-800 text-4xl font-semibold leading-10">
            {selectedTheme.name}
          </h2>
          {/** Breadcrumbs */}
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  onClick={() => {
                    navigate(ROUTES.THEMES)
                  }}
                  className="cursor-pointer"
                >
                  Themes
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink
                  onClick={() => {
                    navigate(`${ROUTES.THEMES}?type=general`)
                  }}
                  className="cursor-pointer"
                >
                  General
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{selectedTheme.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/** Actions */}
        <div className="flex flex-row gap-2">
          <Button
            variant="primary"
            className="rounded-full"
            disabled={buttonDisabled}
            onClick={() => {
              updateTheme(store?.ID, selectedTheme.ID.toString())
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
      </div>
      {/** Theme details */}
      <div className="px-6 py-4 w-full flex flex-row gap-8 relative">
        {/** Details */}
        <div className="flex flex-col gap-2 w-full max-w-[700px]">
          <div className="rounded-3xl w-full">
            <img src={selectedImage} className="w-full" />
          </div>
          <div className="w-full overflow-auto flex flex-row gap-2 mb-6">
            {images.map((image) => (
              <div
                className={classNames(
                  'min-w-[127px] max-w-[127px] rounded-3xl overflow-hidden group cursor-pointer hover:opacity-80 transition-all duration-300',
                  selectedImage === image && 'border-4 border-primary-border'
                )}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image}
                  className="w-full h-full rounded-2xl group-hover:scale-110 transition-all duration-150"
                />
              </div>
            ))}
          </div>

          <div className="self-stretch p-6 bg-[#EAECF0] rounded-3xl inline-flex flex-col justify-start items-start gap-3 overflow-hidden">
            <div className="justify-start text-zinc-800 text-xl font-bold leading-9">
              About Theme
            </div>
            <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
              ZenFlow – A dynamic microsite template designed specifically for
              yoga instructors and wellness brands. Fully responsive and
              optimized for online classes, it's ideal for promoting yoga
              sessions, sharing wellness tips, and enhancing client engagement.
            </div>
            <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
              ZenFlow – A dynamic microsite template designed specifically for
              yoga instructors and wellness brands. Fully responsive and
              optimized for online classes, it's ideal for promoting yoga
              sessions, sharing wellness tips, and enhancing client engagement.
            </div>
            <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
              ZenFlow – A dynamic microsite template designed specifically for
              yoga instructors and wellness brands. Fully responsive and
              optimized for online classes, it's ideal for promoting yoga
              sessions, sharing wellness tips, and enhancing client engagement.
            </div>
            <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
              ZenFlow – A dynamic microsite template designed specifically for
              yoga instructors and wellness brands. Fully responsive and
              optimized for online classes, it's ideal for promoting yoga
              sessions, sharing wellness tips, and enhancing client engagement.
            </div>
            <div className="self-stretch justify-start text-zinc-800 text-base font-normal leading-relaxed">
              ZenFlow – A dynamic microsite template designed specifically for
              yoga instructors and wellness brands. Fully responsive and
              optimized for online classes, it's ideal for promoting yoga
              sessions, sharing wellness tips, and enhancing client engagement.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
