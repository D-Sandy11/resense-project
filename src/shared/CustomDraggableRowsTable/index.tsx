import React, { useContext, useMemo, useState } from "react";
import type { DragEndEvent } from "@dnd-kit/core";
import { DndContext, UniqueIdentifier } from "@dnd-kit/core";
import type { SyntheticListenerMap } from "@dnd-kit/core/dist/hooks/utilities";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { AntdButton, AntdTable, ColumnsType } from "@/core/AntdWrappers";
import { HolderOutlined } from "@/core/AntdIconsWrappers";

import { themeConfig } from "@/ThemeConfig";

// how to use this CustomDraggableRowTable component is described in the end of the file

// -------------------------------------------------------------------------------------------------------------------------

interface IRowContextProps {
  setActivatorNodeRef?: (element: HTMLElement | null) => void;
  listeners?: SyntheticListenerMap;
}

const RowContext = React.createContext<IRowContextProps>({});

// drag handle component/icon which can be used to drag and drop rows of the table

export const DragHandle: React.FC = () => {
  const { setActivatorNodeRef, listeners } = useContext(RowContext);

  return (
    <AntdButton
      className="rs-button-icon"
      type="text"
      size="small"
      icon={<HolderOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
      style={{ cursor: "move" }}
      ref={setActivatorNodeRef}
      {...listeners}
    />
  );
};

// -------------------------------------------------------------------------------------------------------------------------

// custom draggable rows to override table rows using Components prop

interface IRowProps<T> extends React.HTMLAttributes<HTMLTableRowElement> {
  "data-row-key": UniqueIdentifier;
  data: T;
}

// const Row: React.FC<RowProps> = (props) => {
const Row = <T extends object>(props: IRowProps<T>) => {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: props["data-row-key"],
  });

  const style: React.CSSProperties = {
    ...props.style,
    transform: CSS.Translate.toString(transform),
    transition,
    ...(isDragging ? { position: "relative", zIndex: 9999 } : {}),
  };

  const contextValue = useMemo<IRowContextProps>(
    () => ({ setActivatorNodeRef, listeners }),
    [setActivatorNodeRef, listeners],
  );

  return (
    <RowContext.Provider value={contextValue}>
      <tr {...props} ref={setNodeRef} style={style} {...attributes} />
    </RowContext.Provider>
  );
};

// -------------------------------------------------------------------------------------------------------------------------

// custom draggable rows table component

interface ICustomDraggableRowTableProps<T extends { [rowKey: string]: UniqueIdentifier }> {
  data: T[];
  columns: ColumnsType<T>;
  rowKey: keyof T;
  onRowReorder: (reorderedData: T[]) => void;
}

const CustomDraggableRowTable = <T extends { [rowKey: string]: UniqueIdentifier }>({
  data,
  columns,
  rowKey,
  onRowReorder,
}: ICustomDraggableRowTableProps<T>) => {
  const [dataSource, setDataSource] = useState<T[]>(data);

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (active.id !== over?.id) {
      setDataSource((prevState) => {
        const activeIndex = prevState.findIndex((record) => record[rowKey as keyof T] === active?.id);
        const overIndex = prevState.findIndex((record) => record[rowKey as keyof T] === over?.id);
        const reorderedData = arrayMove(prevState, activeIndex, overIndex);
        onRowReorder(reorderedData);
        return reorderedData;
      });
    }
  };

  return (
    <DndContext modifiers={[restrictToVerticalAxis]} onDragEnd={onDragEnd}>
      <SortableContext
        items={dataSource.map((rowData) => rowData[rowKey] as UniqueIdentifier)}
        strategy={verticalListSortingStrategy}
      >
        <AntdTable
          className="wp100"
          rowKey="key"
          components={{ body: { row: Row } }}
          columns={columns}
          dataSource={dataSource}
          pagination={false}
        />
      </SortableContext>
    </DndContext>
  );
};

export default CustomDraggableRowTable;

// How to use this CustomDraggableRowTable ->

// -------------------------------------------------------------------------------------------------------------------------
// STEP - 1
// declare columns and initial data for your table

// interface IDataType {
//   [key: string]: UniqueIdentifier;
//   designation: string;
// }

// use DragHandle component exported from this file
// const columns: ColumnsType<IDataType> = [
//   { title: "Designation", dataIndex: "designation" },
//   { key: "sort", align: "center", width: 80, render: () => <DragHandle /> },
// ];

// this initial data maybe hardcoded in ui or coming from backend through api
// const initialData: IDataType[] = [
//   { key: "1", designation: "Director" },
//   { key: "2", designation: "Principal" },
//   { key: "3", designation: "Professor" },
// ];

// -------------------------------------------------------------------------------------------------------------------------

// STEP - 2
// write 1 callback function say handleRowReorder where you'll get whole table data in callback which we can use to store, or to pass to api

// const [data, setData] = useState<IDataType[]>(initialData);

// const handleRowReorder = (reorderedData: IDataType[]) => {
//   // here we'll get our table data in reorderedData variable
//   setData(reorderedData);
// };

// -------------------------------------------------------------------------------------------------------------------------

// STEP - 3
// call this component using above parameters

// return (
//   <CustomDraggableRowTable<IDataType>
//     data={initialData}
//     columns={columns}
//     rowKey="key"
//     onRowReorder={handleRowReorder}
//   />
// );

// provide data type of your rows as a generic type to your component so table can be modified as per any datatype you provide
