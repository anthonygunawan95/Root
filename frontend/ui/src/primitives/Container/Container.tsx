import * as React from "react";
import tw, { styled } from "twin.macro";
import { classNames } from "../../utility";

const containerVariants = {
  default: tw`max-w-7xl`,
  xxs: tw`max-w-xs`,
  xs: tw`max-w-sm`,
  sm: tw`max-w-2xl`,
  md: tw`max-w-4xl`,
  lg: tw`max-w-6xl`,
  xl: tw`max-w-7xl`,
  mobile: tw`max-w-[500px]`,
  full: tw`max-w-none`,
};

const containerPaddings = {
  default: tw`px-4 sm:px-6 lg:px-8`,
  none: tw`px-0`,
};

interface StyledContainerProps {
  maxWidth?: keyof typeof containerVariants;
  padding?: keyof typeof containerPaddings;
}

const StyledContainer = styled.div<StyledContainerProps>(
  ({ maxWidth = "default", padding = "default" }) => [
    tw`w-full mx-auto`,
    containerVariants[maxWidth],
    containerPaddings[padding],
  ]
);

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  maxWidth?: keyof typeof containerVariants;
  padding?: keyof typeof containerPaddings;
}

const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, maxWidth = "default", padding = "default", ...props }, ref) => {
    return (
      <StyledContainer
        ref={ref}
        className={classNames("container", className)}
        maxWidth={maxWidth}
        padding={padding}
        {...props}
      />
    );
  }
);

Container.displayName = "Container";

export { Container, containerVariants };
