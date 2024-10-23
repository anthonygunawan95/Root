import React from "react";
import tw, { styled } from "twin.macro";
import { classNames } from "../../utility";

const skeletonVariants = {
	card: tw`h-40 rounded-md bg-neutral-200`,
};

interface StyledSkeletonProps {
	variant?: keyof typeof skeletonVariants;
}

const StyledSkeleton = styled.div<StyledSkeletonProps>(({ variant = "card" }) => [
	tw`animate-pulse`,
	skeletonVariants[variant],
]);

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
	variant?: keyof typeof skeletonVariants;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
	({ className, variant = "card", ...props }, ref) => {
		return <StyledSkeleton variant={variant} className={classNames(className)} {...props} ref={ref} />;
	}
);
Skeleton.displayName = "Skeleton";
