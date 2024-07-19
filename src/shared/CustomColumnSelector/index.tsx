import React, { useState, useEffect } from "react";

import { AntdMenu, AntdButton, AntdInput, AntdSpace, AntdCheckbox, AntdDropdown } from "@/core/AntdWrappers";
import { CaretDownOutlined } from "@/core/AntdIconsWrappers";

import { DEFAULT, FREEZE } from "@/shared/CustomColumnSelector/constants";

interface IColumn {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  sorter?: boolean;
  width?: number;
  checked?: boolean;
  visibility?: "default" | "freeze" | "selectable";
  render?: unknown;
}

interface ICustomColumnSelector {
  columns: IColumn[];
  checkedList: string[];
  setCheckedList: (values: string[]) => void;
}

const { Search } = AntdInput;

const CustomColumnSelector: React.FC<ICustomColumnSelector> = ({ columns, checkedList, setCheckedList }) => {
  // State for temporarily storing the selected columns
  const [tempCheckedList, setTempCheckedList] = useState<string[]>(checkedList);

  // State to control the visibility of the dropdown menu
  const [dropdownVisible, setDropdownVisible] = useState<boolean>(false);

  // State to store the search input value
  const [searchValue, setSearchValue] = useState<string>("");

  // Effect hook to initialize the default and freeze columns on component mount
  useEffect(() => {
    resetColumns();
  }, []);

  // Function to apply the selected columns and close the dropdown
  const applyColumns = () => {
    setCheckedList(tempCheckedList);
    setDropdownVisible(false);
  };

  // Function to reset the columns to their default and freeze states
  const resetColumns = () => {
    const defaultAndFreezeKeys = columns
      .filter((col) => col.visibility === DEFAULT || col.visibility === FREEZE)
      .map((col) => col.key);
    setTempCheckedList(defaultAndFreezeKeys);
    setSearchValue("");
    setCheckedList(defaultAndFreezeKeys);
    setDropdownVisible(false);
  };

  // Filter columns based on the search input value
  const filteredColumns = columns.filter((col) => col.title.toLowerCase().includes(searchValue.toLowerCase()));

  // Menu items to be displayed in the dropdown menu
  const menuItems = (
    <AntdMenu style={{ maxHeight: 300, overflowY: "auto" }}>
      <AntdMenu.Item>
        <Search
          className="rs-search-box"
          placeholder="Search columns"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </AntdMenu.Item>
      {filteredColumns.map(
        (col) =>
          col.visibility !== FREEZE && (
            <AntdMenu.Item key={col.key}>
              <AntdCheckbox
                checked={tempCheckedList.includes(col.key)}
                onChange={(e) =>
                  setTempCheckedList((prev) =>
                    e.target.checked ? [...prev, col.key] : prev.filter((key) => key !== col.key),
                  )
                }
              >
                {col.title}
              </AntdCheckbox>
            </AntdMenu.Item>
          ),
      )}
      <AntdMenu.Divider />
      <AntdMenu.Item>
        <AntdButton type="link" onClick={resetColumns}>
          Reset
        </AntdButton>
        <AntdButton type="primary" onClick={applyColumns}>
          Apply
        </AntdButton>
      </AntdMenu.Item>
    </AntdMenu>
  );

  return (
    <AntdDropdown
      overlay={menuItems}
      trigger={["click"]}
      visible={dropdownVisible}
      onVisibleChange={setDropdownVisible}
    >
      <AntdButton type="link" onClick={(e) => e.preventDefault()}>
        <AntdSpace>
          Select Columns <CaretDownOutlined />
        </AntdSpace>
      </AntdButton>
    </AntdDropdown>
  );
};

export default CustomColumnSelector;
