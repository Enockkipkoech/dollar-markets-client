import { ItemsSelect } from "@/styles/common-styles";
import React from "react";

export interface HandleSelectProps {
  selectItem: any;
  setSelectItem: React.Dispatch<React.SetStateAction<any>>;
  selectDataItems: string[];
  styles?: React.CSSProperties;
  className?: string;
  placeholder?: string;
}

const HandleSelectItems = ({
  selectItem,
  setSelectItem,
  selectDataItems,
  styles,
  className,
  placeholder,
}: HandleSelectProps) => {
  return (
    <ItemsSelect
      sx={styles}
      value={selectItem}
      onChange={(e) => setSelectItem(e.target.value)}
      className={className}
    >
      {placeholder && ( // Render placeholder option if placeholder prop is provided
        <option value="" disabled hidden>
          {placeholder}
        </option>
      )}
      {selectDataItems?.map((value, index) => (
        <option key={index} value={value}>
          {value}
        </option>
      ))}
    </ItemsSelect>
  );
};

export default HandleSelectItems;
