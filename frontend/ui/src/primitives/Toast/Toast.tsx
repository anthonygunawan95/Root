"use client";

import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { X, XIcon, CheckIcon, MessageCircleX, XCircleIcon, CheckCircleIcon, CheckCircle2Icon } from "lucide-react";
import tw, { styled } from "twin.macro";
import { classNames } from "../../utility";
import { MAX_Z_INDEX } from "../../constants/style";

const ToastProvider = ToastPrimitives.Provider;

const ToastViewport = React.forwardRef<
	React.ElementRef<typeof ToastPrimitives.Viewport>,
	React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
	<ToastPrimitives.Viewport
		ref={ref}
		className={classNames(
			"fixed top-0 flex max-h-screen w-full flex-col-reverse p-4 right-1/2 translate-x-1/2 sm:right-0 sm:translate-x-0 sm:top-0 sm:flex-col md:w-auto md:max-w-96",
			className
		)}
		style={{
			zIndex: MAX_Z_INDEX,
		}}
		{...props}
	/>
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;

const toastVariants = {
	default: tw`bg-black text-foreground`,
	destructive: tw`bg-black text-foreground`,
	success: tw`bg-black text-foreground`,
};

const toastSizes = {
	default: tw`p-4 pr-8`,
	sm: tw`p-4 pr-6`,
	lg: tw`p-8 pr-10`,
};

interface StyledToastProps {
	variant?: keyof typeof toastVariants;
	size?: keyof typeof toastSizes;
}

const StyledToast = styled(ToastPrimitives.Root)<StyledToastProps>(({ variant = "default", size = "default" }) => [
	tw`z-[1001] text-white pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-xl border-2 border-secondary shadow-lg transition-all`,
	tw`data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none`,
	tw`data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full`,
	tw`data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full`,
	toastVariants[variant],
	toastSizes[size],
]);

export interface ToastProps extends React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> {
	variant?: keyof typeof toastVariants;
	size?: keyof typeof toastSizes;
}

const Toast = React.forwardRef<React.ElementRef<typeof ToastPrimitives.Root>, ToastProps>(
	({ variant = "default", size = "default", ...props }, ref) => {
		return <StyledToast ref={ref} variant={variant} size={size} className="group" {...props} />;
	}
);
Toast.displayName = ToastPrimitives.Root.displayName;

const ToastAction = React.forwardRef<
	React.ElementRef<typeof ToastPrimitives.Action>,
	React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => (
	<ToastPrimitives.Action
		ref={ref}
		className={classNames(
			"inline-flex h-8 shrink-0 items-center justify-center rounded-md bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
			className
		)}
		{...props}
	/>
));
ToastAction.displayName = ToastPrimitives.Action.displayName;

const ToastClose = React.forwardRef<
	React.ElementRef<typeof ToastPrimitives.Close>,
	React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
	<ToastPrimitives.Close
		ref={ref}
		className={classNames(
			"absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
			className
		)}
		toast-close=""
		{...props}
	>
		<XIcon className="h-4 w-4 text-white font-bold" />
	</ToastPrimitives.Close>
));
ToastClose.displayName = ToastPrimitives.Close.displayName;

const ToastTitle = React.forwardRef<
	React.ElementRef<typeof ToastPrimitives.Title>,
	React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title> & { variant?: keyof typeof toastVariants }
>(({ className, variant, ...props }, ref) => (
	<ToastPrimitives.Title
		ref={ref}
		className={classNames("text-sm md:text-base font-semibold text-white flex items-center gap-2", className)}
		{...props}
	>
		{variant === "destructive" && <XCircleIcon className="h-5 w-5 text-red-500" />}
		{variant === "success" && <CheckCircle2Icon className="h-5 w-5 text-white" />}
		{props.children}
	</ToastPrimitives.Title>
));
ToastTitle.displayName = ToastPrimitives.Title.displayName;

const ToastDescription = React.forwardRef<
	React.ElementRef<typeof ToastPrimitives.Description>,
	React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
	<ToastPrimitives.Description
		ref={ref}
		className={classNames("text-sm opacity-90 text-neutral-300", className)}
		{...props}
	/>
));
ToastDescription.displayName = ToastPrimitives.Description.displayName;

type ToastActionElement = React.ReactElement<typeof ToastAction>;

export {
	type ToastActionElement,
	ToastProvider,
	ToastViewport,
	Toast,
	ToastTitle,
	ToastDescription,
	ToastClose,
	ToastAction,
};
