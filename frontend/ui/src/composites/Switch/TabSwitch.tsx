import tw, { styled } from "twin.macro";
import { Button } from "../../primitives";
import { classNames } from "../../utility";

interface Props {
  texts: string[];
  current?: string;
  setCurrent: (value: string) => void;
  className?: string;
  size?: keyof typeof sizes;
}

const sizes = {
  default: tw`h-6 px-4 py-0.5`,
  lg: tw`h-8 px-4 py-0.5`,
};

interface StyledTabButtonProps {
  size?: keyof typeof sizes;
}

const StyledTabButton = styled(Button)<StyledTabButtonProps>(
  ({ size = "default", className }) => [sizes[size], className]
);

export const TabSwitch = (props: Props) => {
  const { texts, current, setCurrent, className, size } = props;

  return (
    <div>
      {texts.map((x, index) => (
        <StyledTabButton
          key={index}
          className={classNames(
            "border border-[#401F9C] text-sm",
            index === 0
              ? "rounded-l-xl !rounded-r-none border-r-0"
              : "rounded-r-xl !rounded-l-none border-l-0",
            current === x ? "bg-[#401F9C]" : "bg-[#401F9C40]",
            className
          )}
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
            e.preventDefault();

            setCurrent(x);
          }}
          size={size}
        >
          {x}
        </StyledTabButton>
      ))}
    </div>
  );
};
