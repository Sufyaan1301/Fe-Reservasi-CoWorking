import React from "react";
import { BaseButtonProps } from "@/components/interface/InterfaceButton";

const SecondaryButton = ({
  children,
  className,
  onClick,
  disabled = false,
  isLoading = false,
  type = "button",
}: BaseButtonProps) => {
  return (
    <button
      type={type}
      className={
        "p-1.5 min-w-[40px] font-medium border-2 flex items-center justify-center " +
        (disabled || isLoading
          ? "border-red-600/10 text-gray-500 cursor-not-allowed "
          : "border-red-600 hover:bg-red-600 hover:text-white ease-in duration-200 text-red-600 cursor-pointer ") +
        "rounded-lg " +
        className
      }
      disabled={disabled || isLoading}
      onClick={onClick}
    >
      {isLoading ? (
        <div className="w-full flex justify-center items-center">
          <span className="loading loading-spinner loading-sm"></span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};

export default SecondaryButton;