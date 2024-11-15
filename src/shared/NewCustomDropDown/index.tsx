import React, { useState, useEffect } from "react";

import {
  AntdButton,
  AntdCheckbox,
  AntdDropdown,
  AntdInput,
  AntdMenu,
  AntdSpace,
  AntdTag,
  AntdTypography,
} from "@/core/AntdWrappers";
import { CaretDownOutlined, CloseOutlined } from "@/core/AntdIconsWrappers";
import translator from "@/i18n/translator";

import { IDepartmentListProps, IEducationalProps } from "@/features/VisionAndMission/DepartmentLevel/department";

const { Search } = AntdInput;

interface IFilterItem {
  value: string;
  label: string;
}

interface ICustomFilterSelector {
  column?: string;
  title: React.ReactNode;
  options?: IFilterItem[];
  items?: IFilterItem[];
  onChange?: (value: string, option?: IEducationalProps | IDepartmentListProps) => void;
  onApply?: (selectedKeys: string[], column: string) => void;
  defaultValue?: string; // Optional prop for default value
  mandatory?: boolean; // Prop to indicate if the selection is mandatory
}

const CustomDropdown: React.FC<ICustomFilterSelector> = ({
  column,
  title,
  options = [],
  items = [],
  onChange,
  onApply,
  defaultValue,
  mandatory,
}) => {
  const [selectedKey, setSelectedKey] = useState<string>(defaultValue || "");
  const [checkedList, setCheckedList] = useState<string[]>([]);
  const [tempCheckedList, setTempCheckedList] = useState<string[]>([]);
  const [dropdownVisible, setDropdownVisible] = useState<boolean>(false);
  const [searchValue, setSearchValue] = useState<string>("");

  const combinedOptions = options.length > 0 ? options : items;

  useEffect(() => {
    if (defaultValue !== selectedKey) {
      setSelectedKey(defaultValue || "");
      onChange?.(
        defaultValue || "",
        combinedOptions.find((option) => option.value === defaultValue),
      );
    }
  }, [defaultValue]);

  useEffect(() => {
    resetFilters();
  }, [combinedOptions]);

  // Reset the search value when the dropdown is closed
  useEffect(() => {
    if (!dropdownVisible) {
      setSearchValue("");
    }
  }, [dropdownVisible]);

  const applyFilters = () => {
    setCheckedList(tempCheckedList);
    onApply?.(tempCheckedList, column || "");
    setDropdownVisible(false);
  };

  const resetFilters = () => {
    setTempCheckedList([]);
    setSearchValue(""); // Reset search value
    setDropdownVisible(false);
  };

  const filteredItems = combinedOptions.filter((item) => item.label.toLowerCase().includes(searchValue.toLowerCase()));

  const applyFilter = (key: string) => {
    const selectedOption = combinedOptions.find((item) => item.value === key);
    setSelectedKey(key);
    onChange?.(key, selectedOption);
    setDropdownVisible(false);
  };

  const clearSelection = () => {
    setSelectedKey("");
    onChange?.("", { value: "", label: "" });
  };

  const clearAllSelections = () => {
    setCheckedList([]);
    setTempCheckedList([]);
    onApply?.([], column || "");
  };

  const Menu = (
    <AntdMenu>
      <AntdMenu.Item>
        <Search
          className="rs-search-box"
          placeholder={translator("customColumnFilters.searchPlaceholder")}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </AntdMenu.Item>
      {filteredItems.map((item) => (
        <AntdMenu.Item
          key={item.value}
          onClick={() => {
            if (!onApply) {
              applyFilter(item.value);
            }
          }}
        >
          {onApply ? (
            <AntdCheckbox
              checked={tempCheckedList.includes(item.value)}
              onChange={(e) =>
                setTempCheckedList((prev) =>
                  e.target.checked ? [...prev, item.value] : prev.filter((key) => key !== item.value),
                )
              }
            >
              {item.label}
            </AntdCheckbox>
          ) : (
            <AntdSpace>
              <AntdTypography.Text>{item.label}</AntdTypography.Text>
              {selectedKey === item.value && <CaretDownOutlined />}
            </AntdSpace>
          )}
        </AntdMenu.Item>
      ))}
      {onApply && <AntdMenu.Divider />}
      {onApply && (
        <AntdMenu.Item>
          <AntdButton type="link" onClick={resetFilters}>
            {translator("customColumnFilters.resetButton")}
          </AntdButton>
          <AntdButton type="primary" onClick={applyFilters}>
            {translator("customColumnFilters.applyButton")}
          </AntdButton>
        </AntdMenu.Item>
      )}
    </AntdMenu>
  );

  return (
    <AntdDropdown overlay={Menu} trigger={["click"]} visible={dropdownVisible} onVisibleChange={setDropdownVisible}>
      <AntdButton
        type="link"
        style={{ color: "grey", textDecoration: "none" }}
        onClick={(e) => e.preventDefault()}
        className="p-0"
      >
        <AntdSpace>
          <AntdSpace direction="vertical">
            <span>{title}</span>
            {selectedKey && (
              <AntdTag
                closable={!mandatory}
                bordered={false}
                onClose={(e) => {
                  e.preventDefault();
                  clearSelection();
                }}
                closeIcon={<CloseOutlined />}
              >
                {combinedOptions.find((item) => item.value === selectedKey)?.label}
              </AntdTag>
            )}
            {checkedList.length > 0 && onApply && (
              <AntdTag
                closable
                bordered={false}
                onClose={(e) => {
                  e.preventDefault();
                  clearAllSelections();
                }}
                closeIcon={<CloseOutlined />}
              >
                {checkedList.length} selected
              </AntdTag>
            )}
          </AntdSpace>

          <CaretDownOutlined />
        </AntdSpace>
      </AntdButton>
    </AntdDropdown>
  );
};

export default CustomDropdown;
