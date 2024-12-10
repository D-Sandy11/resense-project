import React from "react";
import {
  Row as AntdRow,
  Col as AntdCol,
  Switch as AntdSwitch,
  Select as AntdSelect,
  Checkbox as AntdCheckbox,
  DatePicker as AntdDatePicker,
  Form,
  Input,
  Button,
  Space,
  Radio,
  Steps,
  Typography,
  List,
  Avatar,
  Tabs,
  Layout,
  Tooltip,
  Divider,
  Table,
  Menu,
  Spin,
  Popover,
  Image as AntdImage,
  Flex as AntdFlex,
  Result,
  Modal,
  Tag,
  Card,
  InputNumber,
  SelectProps,
  DatePickerProps,
  Dropdown,
  Collapse,
  Upload,
  Badge,
  Breadcrumb,
  AutoComplete,
  TimePicker,
} from "antd";

import {
  // LayoutProps,
  RowProps,
  ColProps,
  // TabsProps,
  SwitchProps,
  // SelectProps,
  CheckboxProps,
  // DatePickerProps,
  ButtonProps,
  ImageProps,
  FlexProps,
} from "antd/es";

import type { ColumnsType } from "antd/es/table";
import type { FormProps as AntdFormProps } from "antd/es/form";

import { UploadChangeParam, UploadFile } from "antd/es/upload";

const { Option } = AntdSelect;

// Exporting Ant Design components as a wrapper
// const Layout: React.FC<LayoutProps> = (props) => <AntdLayout {...props} />;
const Row: React.FC<RowProps> = (props) => <AntdRow {...props} />;
const Col: React.FC<ColProps> = (props) => <AntdCol {...props} />;
// const Tabs: React.FC<TabsProps> = (props) => <AntdTabs {...props} />;
const Switch: React.FC<SwitchProps> = (props) => <AntdSwitch {...props} />;
const Select: React.FC<SelectProps> = (props) => {
  const { className, ...restProps } = props;
  return <AntdSelect className={`rs-org-select ${className}`} {...restProps} />;
};
const DatePicker: React.FC<DatePickerProps> = (props) => {
  const { className, ...restProps } = props;
  return <AntdDatePicker className={`rs-org-date-picker ${className}`} {...restProps} />;
};

const AntdTimePicker: React.FC<DatePickerProps> = (props) => {
  const { className, ...restProps } = props;
  return <TimePicker className={`rs-org-date-picker ${className}`} {...restProps} />;
};

// const Select: React.FC<SelectProps> = (props) => <AntdSelect {...props} />;
const Checkbox: React.FC<CheckboxProps> = (props) => <AntdCheckbox className="rs-org-checkbox" {...props} />;
// const DatePicker: React.FC<DatePickerProps> = (props) => <AntdDatePicker {...props} />;
// const Button: React.FC<ButtonProps> = (props) => <AntdButton {...props} />;
const Image: React.FC<ImageProps> = (props) => <AntdImage {...props} />;
const Flex: React.FC<FlexProps> = (props) => <AntdFlex {...props} />;

export { Row as AntdRow };
export { Col as AntdCol };
export { Switch as AntdSwitch };
export { Checkbox as AntdCheckbox };
export { DatePicker as AntdDatePicker };
export { AntdTimePicker };
export { Form as AntdForm };
export { Input as AntdInput };
export { Button as AntdButton };
export { Typography as AntdTypography };
export { Tooltip as AntdTooltip };
export { Divider as AntdDivider };
export { Table as AntdTable };
export { Select as AntdSelect };
export { Option as AntdOption };
export { Layout as AntdLayout };
export { List as AntdList };
export { Avatar as AntdAvatar };
export { Tabs as AntdTabs };
export { Space as AntdSpace };
export { Radio as AntdRadio };
export { Select };
export { Steps };
export { Typography };
export type { ButtonProps as AntdButtonProps };
export type { AntdFormProps };
export { Space };
export { Popover as AntdPopver };
export { Image as AntdImage };
export { Flex as AntdFlex };
export { Menu as AntdMenu };
export { Result as AntdResult };
export { Spin as AntdSpin };
export { Tag as AntdTag };
export { Modal as AntdModal };
export { Card as AntdCard };
export { InputNumber as AntdInputNumber };
export { Dropdown as AntdDropdown };
export { Collapse as AntdCollapse };
export { Upload as AntdUpload };
export { Upload };
export { Badge as AntdBadge };
export { ColumnsType };
export { Breadcrumb };
export type { UploadChangeParam };
export type { UploadFile };
export { Popover as AntdPopover };
export { AutoComplete as AntdAutoComplete };
