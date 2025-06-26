import React from 'react'
import tw from 'twin.macro'

// select styles
export const selectVariants = {
  default: tw`rounded-md border border-neutral-300`,
}
export const selectSizes = {
  default: tw`h-auto px-4 py-3 text-sm`,
  sm: tw`h-8 px-2 py-1 text-xs`,
  lg: tw`h-10 px-3 py-3`,
  xl: tw`h-[52px] px-3 text-base`,
}
export const selectWidths = {
  default: tw`w-auto`,
  full: tw`w-full`,
}
export const selectColors = {
  default: tw`bg-white focus:border-black`,
  grey: tw`bg-neutral-200 focus:border-black`,
  primary: tw`bg-background border-primary-border focus:border-primary-focus`,
}
export interface StyledSelectProps {
  variant?: keyof typeof selectVariants
  size?: keyof typeof selectSizes
  width?: keyof typeof selectWidths
  selectColor?: keyof typeof selectColors
}

// context
export const SelectContext = React.createContext<StyledSelectProps>({})
export const useSelectContext = () => React.useContext(SelectContext)

// select content
export const selectContentVariants = {
  default: tw`rounded-md shadow-lg`,
}
export const selectContentColors = {
  default: tw`bg-white border border-neutral-300`,
  grey: tw`bg-neutral-200 border border-neutral-300`,
  primary: tw`bg-background border border-primary-border`,
}

// select item
export const selectItemSizes = {
  default: tw`text-sm`,
  sm: tw`text-xs`,
  lg: tw``,
  xl: tw`text-sm`,
}
export const selectItemColors = {
  default: tw`text-black hover:bg-neutral-100`,
  grey: tw`text-black hover:bg-neutral-300`,
  primary: tw`text-white hover:bg-primary-hover`,
}

// select label
export const selectLabelSizes = {
  default: tw`text-sm`,
  sm: tw`text-xs`,
  lg: tw``,
  xl: tw`text-sm`,
}
