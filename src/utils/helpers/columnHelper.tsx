/* eslint-disable @typescript-eslint/no-explicit-any */
import { AntdButton, AntdFlex, AntdInput } from "@/core/AntdWrappers";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { ColumnType } from "antd/es/table";

// Utility type for deep indexing
type NestedKeyOf<T> = {
  [K in keyof T & (string | number)]: T[K] extends object ? `${K}` | `${K}.${NestedKeyOf<T[K]>}` : `${K}`;
}[keyof T & (string | number)];

// Utility type to get the nested value type
type NestedValue<T, P extends string> = P extends `${infer Key}.${infer Rest}`
  ? Key extends keyof T
    ? Rest extends NestedKeyOf<T[Key]>
      ? NestedValue<T[Key], Rest>
      : never
    : never
  : P extends keyof T
    ? T[P]
    : never;

// Helper function to get nested value
const getNestedValue = <T, P extends NestedKeyOf<T>>(obj: T, path: P): NestedValue<T, P> | undefined => {
  return path.split(".").reduce((acc, part) => acc && (acc as Record<string, unknown>)[part], obj as unknown) as
    | NestedValue<T, P>
    | undefined;
};

const getColumnSearchProps = (dataIndex: NestedKeyOf<any>): ColumnType<any> => ({
  filterDropdown: ({ setSelectedKeys, selectedKeys, confirm }: any) => (
    <AntdFlex gap={5} vertical className="p-0.5">
      <AntdInput
        autoFocus
        placeholder="Type text here"
        value={selectedKeys[0]}
        onChange={(e) => {
          setSelectedKeys(e.target.value ? [e.target.value] : []);
          confirm({ closeDropdown: false });
        }}
        onPressEnter={() => {
          confirm();
          setSelectedKeys([]);
        }}
      />
      <AntdButton
        type="primary"
        onClick={() => {
          setSelectedKeys([]);
        }}
        size="small"
        style={{ width: 90 }}
      >
        Reset
      </AntdButton>
    </AntdFlex>
  ),
  filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />,
  onFilter: (value: boolean | React.Key, record: any): boolean => {
    const nestedValue = getNestedValue(record, dataIndex);
    return nestedValue ? nestedValue.toString().toLowerCase().includes(value.toString().toLowerCase()) : false;
  },
});

export default getColumnSearchProps;
