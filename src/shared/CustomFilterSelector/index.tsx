import React, { useState, useEffect } from "react";

import { AntdButton, AntdCheckbox, AntdDropdown, AntdInput, AntdMenu, AntdSpace, AntdTag } from "@/core/AntdWrappers";
import { CaretDownOutlined, CloseOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";
import translator from "@/i18n/translator";

import { themeConfig } from "@/ThemeConfig";
interface IFilterItem {
  value: string;
  label: string;
}

interface ICustomFilterSelector {
  column: string;
  title: string;
  items: IFilterItem[] | undefined;
  onApply: (selectedKeys: string[], column: string) => void;
}

const CustomFilterSelector: React.FC<ICustomFilterSelector> = ({ column, title, items, onApply }) => {
  // State to manage the currently checked filters
  const [checkedList, setCheckedList] = useState<string[]>([]);
  // State to manage the temporary checked filters before applying
  const [tempCheckedList, setTempCheckedList] = useState<string[]>([]);
  // State to control the visibility of the dropdown menu
  const [dropdownVisible, setDropdownVisible] = useState<boolean>(false);
  // State to store the search input value
  const [searchValue, setSearchValue] = useState<string>("");

  // Effect hook to reset filters when items change
  useEffect(() => {
    resetFilters();
  }, [items]);

  // Function to apply the selected filters and close the dropdown
  const applyFilters = () => {
    setCheckedList(tempCheckedList);
    onApply(tempCheckedList, column);
    setDropdownVisible(false);
  };

  // Function to reset the filters and close the dropdown
  const resetFilters = () => {
    setTempCheckedList([]);
    setSearchValue("");
    setDropdownVisible(false);
  };

  // Filter the items based on the search input value
  const filteredItems = (items ?? []).filter((item) => item.label.toLowerCase().includes(searchValue.toLowerCase()));

  // Menu items to be displayed in the dropdown menu
  const menu = (
    <AntdMenu>
      <AntdMenu.Item>
        <AntdInput
          className="rs-search-box fs-3 p-0.5 rs-search-box-clear"
          placeholder={translator("customColumnFilters.searchPlaceholder")}
          value={searchValue}
          prefix={<SearchOutlined className="pr-0.5" style={{ color: themeConfig.token.secondaryGrey }} />}
          onChange={(e) => setSearchValue(e.target.value)}
          allowClear
        />
      </AntdMenu.Item>
      {filteredItems.map((item) => (
        <AntdMenu.Item key={item.value}>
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
        </AntdMenu.Item>
      ))}
      <AntdMenu.Divider />
      <AntdMenu.Item>
        <AntdButton type="link" onClick={resetFilters}>
          {translator("customColumnFilters.resetButton")}
        </AntdButton>
        <AntdButton type="primary" onClick={applyFilters}>
          {translator("customColumnFilters.applyButton")}
        </AntdButton>
      </AntdMenu.Item>
    </AntdMenu>
  );

  // Function to clear all selected filters
  const clearAllSelections = () => {
    setCheckedList([]);
    setTempCheckedList([]);
    onApply([], column);
  };
  return (
    <AntdDropdown overlay={menu} trigger={["click"]} visible={dropdownVisible} onVisibleChange={setDropdownVisible}>
      <AntdButton type="link" style={{ color: "grey", textDecoration: "none" }} onClick={(e) => e.preventDefault()}>
        <AntdSpace direction="vertical">
          <span>
            {title}
            <CaretDownOutlined className="p-0.5" />
          </span>
          {checkedList.length > 0 && (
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
      </AntdButton>
    </AntdDropdown>
  );
};

export default CustomFilterSelector;
