import { BaseButtonProps } from "@/components/interface/InterfaceButton";
import clsx from "clsx";

const TableButton = ({
  children,
  className,
  onClick,
  isActive = false,
}: BaseButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "cursor-pointer rounded-md p-2 border-2 duration-300 ease-in-out",
        className,
        {
          "bg-red-600 text-white": isActive,
          "border-gray-300 hover:border-red-600": !isActive,
        }
      )}
    >
      {children}
    </button>
  );
};

export default TableButton;