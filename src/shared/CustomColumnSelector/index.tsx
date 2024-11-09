import React, { useState, useEffect } from "react";

import {
  AntdMenu,
  AntdButton,
  AntdInput,
  AntdCheckbox,
  AntdDropdown,
  AntdTypography,
  AntdFlex,
} from "@/core/AntdWrappers";
import { CaretDownOutlined, InsertRowRightOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";

import { DEFAULT, FREEZE } from "@/shared/CustomColumnSelector/constants";

import "./style.scss";
import { themeConfig } from "@/ThemeConfig";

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
    <AntdMenu style={{ maxHeight: 300, padding: 0 }} className="ovf-y mt-0.5">
      <AntdMenu.Item className="rs-org-dropdown-search bg-light">
        <AntdTypography.Text className="d-block fs-2 mb-0.25" style={{ color: "var(--grey75)" }}>
          Choose Columns
        </AntdTypography.Text>
        <AntdInput
          className="rs-search-box fs-3 p-0.5 rs-search-box-clear"
          placeholder="Search columns"
          value={searchValue}
          prefix={<SearchOutlined className="pr-0.5" style={{ color: themeConfig.token.secondaryGrey }} />}
          onChange={(e) => setSearchValue(e.target.value)}
          allowClear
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
      <AntdMenu.Item className="rs-org-dropdown-action-btn bg-light">
        <AntdMenu.Divider className="wp100" />
        <AntdFlex gap="small" flex={1} className="p-0.5">
          <AntdButton type="default" onClick={resetColumns} className="flex-1">
            Reset
          </AntdButton>
          <AntdButton type="primary" onClick={applyColumns} className="flex-1">
            Apply
          </AntdButton>
        </AntdFlex>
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
      <AntdButton
        type="link"
        className="rs-org-btn-grey px-0.5"
        onClick={(e) => e.preventDefault()}
        icon={<InsertRowRightOutlined />}
      >
        <AntdTypography.Text className="rs-org-btn-grey-text fs-3 fw-medium">Select Columns</AntdTypography.Text>
        <CaretDownOutlined className="rs-org-btn-grey-right-icon" />
      </AntdButton>
    </AntdDropdown>
  );
};

export default CustomColumnSelector;
