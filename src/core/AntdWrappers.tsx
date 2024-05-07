import React from "react";
import {
  Row as AntdRow,
  Col as AntdCol,
  Switch as AntdSwitch,
  Select,
  Checkbox as AntdCheckbox,
  DatePicker,
  Form,
  Input,
  Button as AntdButton,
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

// Exporting Ant Design components as a wrapper
// const Layout: React.FC<LayoutProps> = (props) => <AntdLayout {...props} />;
const Row: React.FC<RowProps> = (props) => <AntdRow {...props} />;
const Col: React.FC<ColProps> = (props) => <AntdCol {...props} />;
// const Tabs: React.FC<TabsProps> = (props) => <AntdTabs {...props} />;
const Switch: React.FC<SwitchProps> = (props) => <AntdSwitch {...props} />;
// const Select: React.FC<SelectProps> = (props) => <AntdSelect {...props} />;
// const Select: React.FC<SelectProps> = (props) => <Select {...props} />;
const Checkbox: React.FC<CheckboxProps> = (props) => <AntdCheckbox {...props} />;
// const DatePicker: React.FC<DatePickerProps> = (props) => <AntdDatePicker {...props} />;
const Button: React.FC<ButtonProps> = (props) => <AntdButton {...props} />;
const Image: React.FC<ImageProps> = (props) => <AntdImage {...props} />;
const Flex: React.FC<FlexProps> = (props) => <AntdFlex {...props} />;

// export { Layout as AntdLayout };
export { Row as AntdRow };
export { Col as AntdCol };
// export { Tabs as AntdTabs };
export { Switch as AntdSwitch };
// export { Select as AntdSelect };
// export { Select };
export { Checkbox as AntdCheckbox };
export { DatePicker as AntdDatePicker };
export { Form as AntdForm };
export { Input as AntdInput };
export { Button as AntdButton };
export { Typography as AntdTypography };
export { Tooltip as AntdTooltip };
export { Divider as AntdDivider };
export { Table as AntdTable };
export { Select as AntdSelect };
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
