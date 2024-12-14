import * as React from "react";
import tw, { styled, css } from "twin.macro";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faUser,
  faEnvelope,
  IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import { classNames } from "../../utility";

// input styles
const inputVariants = {
  default: tw`rounded-md border border-neutral-300`,
  error: tw`rounded-md border border-destructive`,
  disabled: tw`rounded-md border border-neutral-300 bg-neutral-300 cursor-not-allowed`,
  text: tw`border-none`,
};

const inputSizes = {
  default: tw`h-9 pr-3 py-2 text-sm`,
  sm: tw`h-8 pr-2 py-1 text-xs`,
  lg: tw`h-10 pr-4 py-3`,
  xl: tw`h-12 pr-5 py-4 text-lg`,
};

const inputWidths = {
  default: tw`w-auto`,
  full: tw`w-full`,
};

const inputColors = {
  default: tw`bg-white focus:border-black`,
  grey: tw`bg-neutral-200 focus:border-black`,
  background: tw`bg-background focus:border-black`,
  primary: tw`bg-background border border-primary-border focus:border-primary-focus text-white`,
};

const inputPadding = {
  default: tw`pl-3`,
  sm: tw`pl-2`,
  lg: tw`pl-4`,
  xl: tw`pl-5`,
};

const inputWithIconPadding = {
  default: tw`!pl-9`,
  sm: tw`!pl-8`,
  lg: tw`!pl-11`,
  xl: tw`!pl-11`,
};

interface StyledInputProps {
  variant?: keyof typeof inputVariants;
  inputSize?: keyof typeof inputSizes;
  width?: keyof typeof inputWidths;
  color?: keyof typeof inputColors;
  hasIcon?: boolean;
  hasPrefix?: boolean;
}

// icon styles
const iconMap: { [key: string]: IconDefinition } = {
  search: faSearch,
  user: faUser,
  envelope: faEnvelope,
};

const iconStyles = {
  default: tw`left-3`,
  sm: tw`left-2`,
  lg: tw`left-4`,
  xl: tw`left-4`,
};

const iconColors = {
  default: "black",
  grey: "neutral-500",
  background: "white",
  primary: "white",
};

const StyledInputWrapper = styled.div`
  ${tw`relative flex items-center w-full`}
`;

const prefixSizes = {
  default: tw`text-sm`,
  sm: tw`text-xs`,
  lg: tw`text-base`,
  xl: tw`text-lg`,
};

const StyledPrefix = styled.span<{
  inputSize: keyof typeof inputSizes;
  offsetWidth: number;
  className?: string;
}>`
  ${tw`absolute text-neutral-500 pointer-events-none`}
  ${({ inputSize }) => [iconStyles[inputSize], prefixSizes[inputSize]]}
  ${({ className }) => className}
`;

const StyledInput = styled.input<StyledInputProps>(
  ({
    variant = "default",
    inputSize = "default",
    width = "default",
    color = "default",
    hasIcon,
    hasPrefix,
  }) => [
    tw`text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus:border`,
    inputVariants[variant],
    inputSizes[inputSize],
    inputWidths[width],
    inputColors[color],
    hasIcon ? inputWithIconPadding[inputSize] : inputPadding[inputSize],
  ]
);

const IconWrapper = styled.div<{ inputSize: keyof typeof inputSizes }>`
  ${tw`absolute inset-y-0 flex items-center pointer-events-none`}
  ${({ inputSize }) => iconStyles[inputSize]}
`;

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: keyof typeof inputVariants;
  inputSize?: keyof typeof inputSizes;
  width?: keyof typeof inputWidths;
  color?: keyof typeof inputColors;
  icon?: keyof typeof iconMap;
  errorMessage?: string;
  prefix?: string;
  prefixClassName?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant = "default",
      inputSize = "default",
      width = "default",
      color = "default",
      type,
      icon,
      errorMessage,
      prefix,
      prefixClassName,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = React.useState(false);

    // prefix styling
    const prefixRef = React.useRef<HTMLSpanElement>(null);
    const [prefixWidth, setPrefixWidth] = React.useState(0);

    React.useEffect(() => {
      if (prefixRef.current && prefix) {
        // Get the actual width of the prefix text
        const width = prefixRef.current.getBoundingClientRect().width;
        setPrefixWidth(width);
      }
    }, [prefix]);

    const getIconColor = (
      inputColor: keyof typeof inputColors,
      isFocused: boolean
    ) => {
      if (isFocused) {
        switch (inputColor) {
          case "default":
            return "black";
          case "grey":
            return "black";
          case "background":
            return "black";
          case "primary":
            return "white";
          default:
            return inputColor;
        }
      }
      return iconColors[inputColor];
    };

    return (
      <>
        <StyledInputWrapper>
          {icon && (
            <IconWrapper inputSize={inputSize}>
              <FontAwesomeIcon
                icon={iconMap[icon]}
                color={getIconColor(color, isFocused)}
              />
            </IconWrapper>
          )}
          {prefix && (
            <StyledPrefix
              ref={prefixRef}
              offsetWidth={prefixWidth}
              inputSize={inputSize}
              className={prefixClassName}
            >
              {prefix}
            </StyledPrefix>
          )}
          <StyledInput
            type={type}
            variant={variant}
            inputSize={inputSize}
            width={width}
            className={classNames(
              className,
              prefix && "pl-[" + prefix.length + "ch]",
              type === "file" ? "!h-auto" : ""
            )}
            style={
              prefix
                ? {
                    paddingLeft: `calc(${prefixWidth}px + 1rem)`,
                  }
                : {}
            }
            ref={ref}
            color={color}
            hasIcon={!!icon}
            hasPrefix={!!prefix}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />
        </StyledInputWrapper>
        {errorMessage && (
          <span className="text-red-500 mt-1 text-sm">{errorMessage}</span>
        )}
      </>
    );
  }
);
Input.displayName = "Input";

export { Input };
