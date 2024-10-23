import * as React from 'react';
import tw, { styled } from 'twin.macro';

const linkVariants = {
  default: tw`text-blue-500`,
  primary: tw`text-primary`,
};

const linkSizes = {
  default: tw`text-base`,
  sm: tw`text-sm`,
  lg: tw`text-lg`,
};

interface StyledLinkProps {
  variant?: keyof typeof linkVariants;
  size?: keyof typeof linkSizes;
}

const StyledLink = styled.a<StyledLinkProps>(({ variant = 'default', size = 'default' }) => [
  tw`inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer hover:underline hover:opacity-80 underline-offset-2`,
  linkVariants[variant],
  linkSizes[size],
]);

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement>, StyledLinkProps {
  external?: boolean;
}

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, variant = 'default', size = 'default', external, ...props }, ref) => {
    return (
      <StyledLink
        className={className}
        variant={variant}
        size={size}
        ref={ref}
        target={external ? '_blank' : props.target}
        {...props}
      />
    );
  }
);

Link.displayName = 'Link';

export { Link, linkVariants };
