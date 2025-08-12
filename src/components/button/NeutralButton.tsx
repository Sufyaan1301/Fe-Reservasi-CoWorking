import React from "react";
import { BaseButtonProps } from "../interface/InterfaceButton";

interface ButtonCustomProps extends BaseButtonProps {
  icon?: React.ReactNode;
}

const NeutralButton: React.FC<ButtonCustomProps> = ({
  onClick,
  className = "",
  icon,
  children,
  type = "button",
  disabled = false,
}) => (
  <button
    type={type}
    className={`cursor-pointer bg-white p-2 py-2.5 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:shadow-red-200 text-xs flex items-center gap-2 ${className}`}
    onClick={onClick}
    disabled={disabled}
  >
    {icon && <span>{icon}</span>}
    {children}
  </button>
);

export default NeutralButton;