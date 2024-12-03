import React, { useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";

import DayFormatComponent from "@/features/Academics/TimeTable/DayFormatSettings/components/DayFormatDetails";

import { AntdForm } from "@/core/AntdWrappers";
import {
  useCreateDayFormatMutation,
  useDeleteDayFormatSettingMutation,
  useUpdateDayFormatSettingsMutation,
  useUpdateDayFormatSwitchMutation,
} from "@/features/Academics/TimeTable/DayFormatSettings/api";

import {
  actionListArray,
  getCurrentTabBasedOnUid,
  getFooterData,
  updateTabsDetails,
} from "@/features/Academics/TimeTable/DayFormatSettings/utils";
import {
  CREATE_FORM,
  DELETE_FORM,
  EDUCATIONAL_UNIT,
  TableInitialValue,
  TimePickerFormat,
  UPDATE_FORM,
} from "@/features/Academics/TimeTable/DayFormatSettings/constants";
import { DELETE, EDIT } from "@/features/Academics/TimeTable/ constants";
import {
  IActiveTabProps,
  IAttributes,
  IDayFormatCreatePayload,
  IRows,
} from "@/features/Academics/TimeTable/DayFormatSettings/DayformatSettings";

const ActiveTabComponent: React.FC<IActiveTabProps> = ({
  data,
  isActiveDashboard,
  selectedEducationalUnit,
  orgType,
}) => {
  const [tableData, setTableData] = useState<IAttributes>({} as IAttributes);
  const [toggleSwitch, setToggleSwitch] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditDeleteModalOpen, setIsEditDeleteModalOpen] = useState(false);
  const [isEditModalOpened, setIsEditModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [isSearchEmpty, setIsSearchEmpty] = useState(false);
  const isDeleteAction = selectedAction === DELETE;
  const formName = isDeleteAction ? DELETE_FORM : selectedAction === EDIT ? UPDATE_FORM : CREATE_FORM;

  const [form] = AntdForm.useForm();

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
    if (isModalOpen) {
      /*  */
      setSelectedAction("create");
    }
  };

  const [updateDayFormatSwitch] = useUpdateDayFormatSwitchMutation();
  const [createDayFormat] = useCreateDayFormatMutation();
  const [deleteDayFormat] = useDeleteDayFormatSettingMutation();
  const [updateDayFormat] = useUpdateDayFormatSettingsMutation();

  const sideBarData = useMemo(() => updateTabsDetails({ data }), [data]);

  const handleDayFormatClick = (e: string) => {
    const currentTabDetails = getCurrentTabBasedOnUid(data, e);
    setToggleSwitch(currentTabDetails.status === "active" ? true : false);
    setTableData(currentTabDetails);
  };

  const handleToggleSwitch = async () => {
    const payload = {
      day_formats: {
        status: !toggleSwitch ? "active" : "inactive",
      },
    };
    await updateDayFormatSwitch({ uid: tableData.uid, payload });
    setToggleSwitch(!toggleSwitch);
  };

  const handleOnCancel = () => {
    toggleModal();
    form.resetFields();
  };

  const handleFormSubmit = async (values: IDayFormatCreatePayload) => {
    const payload = {
      day_formats: {
        edu_unit_uid: selectedEducationalUnit.value || null,
        name: values.name,
        weekly_off: values.weekly_off,
      },
      day_format_sessions: values.rows.map((ele) => {
        return {
          name: ele.name,
          start_time: dayjs(ele.start_time).format(TimePickerFormat),
          end_time: dayjs(ele.end_time).format(TimePickerFormat),
          session_type: ele.name.includes("Session") ? "session" : "recess",
        };
      }),
    };
    const response = await createDayFormat(payload);
    if (response?.data?.success) {
      toggleModal();
      form.resetFields();
    }
  };

  const toggleEditDeletePopOverOpen = () => setIsEditModalOpen(!isEditModalOpened);
  const togglePopoverOpen = () => setIsEditDeleteModalOpen(!isEditDeleteModalOpen);

  useEffect(() => {
    // insert this data into antd formas format
    if (isEditModalOpened) {
      const obj = {
        edu_unit_uid: selectedEducationalUnit.label,
        name: tableData?.name,
        weekly_off: tableData?.weekly_off,
        rows: tableData?.day_format_sessions?.map((ele) => ({
          name: ele?.name,
          start_time: dayjs()
            .set("hour", parseInt(ele?.start_time.split(":")[0], 10))
            .set("minute", parseInt(ele?.start_time.split(":")[1], 10)),
          end_time: dayjs()
            .set("hour", parseInt(ele?.end_time.split(":")[0], 10))
            .set("minute", parseInt(ele?.end_time.split(":")[1], 10)),
        })),
      };
      form.setFieldsValue(obj);
    }
  }, [isEditDeleteModalOpen]);

  useEffect(() => {
    form.setFieldValue(EDUCATIONAL_UNIT, selectedEducationalUnit.label);
  }, [selectedEducationalUnit]);

  const handleOnDeleteSubmit = async () => {
    if (tableData?.uid) {
      const response = await deleteDayFormat(tableData?.uid);
      if (response?.data?.success) {
        toggleEditDeletePopOverOpen();
        form.resetFields();
      }
    }
  };

  const handleOnEditSubmit = async (values: IDayFormatCreatePayload) => {
    const payload = {
      day_formats: {
        edu_unit_uid: selectedEducationalUnit.value || null,
        name: values.name,
        weekly_off: values.weekly_off,
      },
      day_format_sessions: values.rows.map((ele) => {
        return {
          name: ele.name,
          start_time: dayjs(ele.start_time).format(TimePickerFormat),
          end_time: dayjs(ele.end_time).format(TimePickerFormat),
          session_type: ele.name.includes("Session") ? "session" : "recess",
        };
      }),
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const response: any = await updateDayFormat({ uid: tableData?.uid, payload });
    if (response?.data?.success) {
      setTableData(response.data.data.attributes);
      toggleEditDeletePopOverOpen();
      form.resetFields();
    }
  };

  const handleAddSession = (index: number) => {
    const rows: IRows[] = form.getFieldValue("rows") || [];
    const sessionCount = rows.filter((row, idx) => idx <= index && row.name.includes("Session"));
    const newRow = {
      key: rows.length + 1,
      name: `Session ${sessionCount?.length + 1}`,
      start_time: dayjs(rows[index].end_time ?? TableInitialValue[0].start_time),
      end_time: dayjs(rows[index].end_time ?? TableInitialValue[0].end_time),
    };

    // Insert new row at the specified index and shift subsequent rows down
    let c = 1;
    const updatedRows = [
      ...rows.slice(0, index + 1),
      newRow,
      ...rows.slice(index + 1).map((row) => {
        if (row.name.includes("Session")) {
          c += 1;
        }
        return {
          ...row,
          name: row.name.includes("Session") ? `Session ${sessionCount?.length + c}` : row.name,
        };
      }),
    ];

    form.setFieldsValue({ rows: updatedRows });
  };

  const handleAddRecess = (index: number) => {
    const rows: IRows[] = form.getFieldValue("rows") || [];
    const sessionCount = rows.filter((row, idx) => idx <= index && row.name.includes("Recess"));
    const newRow = {
      key: rows.length + 1,
      name: `Recess ${sessionCount?.length + 1}`,
      start_time: dayjs(rows[index].end_time),
      end_time: dayjs(rows[index].end_time),
    };
    let c = 1;
    const updatedRows = [
      ...rows.slice(0, index + 1),
      newRow,
      ...rows.slice(index + 1).map((row) => {
        if (row.name.includes("Recess")) {
          c += 1;
        }
        return {
          ...row,
          name: row.name.includes("Recess") ? `Recess ${sessionCount?.length + c}` : row.name,
        };
      }),
    ];
    form.setFieldsValue({ rows: updatedRows });
  };

  const handleDeleteRow = (index: number) => {
    const rows: IRows[] = form.getFieldValue("rows");
    const objToDelete = rows[index];
    const isSession = objToDelete?.name.includes("Session");
    const name = isSession ? "Session" : "Recess";
    const count = rows.filter((row, idx) => idx <= index && row.name.includes(name))?.length;
    let c = 0;

    const updatedRows = [
      ...rows.slice(0, index),
      ...rows.slice(index + 1).map((row) => {
        if (row.name.includes(name)) {
          c += 1;
        }
        if (isSession) {
          if (row.name.includes("Session")) {
            return { ...row, name: `Session ${count + c - 1}` };
          } else {
            return row;
          }
        } else {
          if (row.name.includes("Recess"))
            return {
              ...row,
              name: `Recess ${count + c - 1}`,
            };
          else {
            return row;
          }
        }
      }),
    ];
    if (updatedRows?.length > 1 && index != 0) {
      updatedRows[index].start_time = updatedRows[index - 1].end_time;
      updatedRows[index].end_time = updatedRows[index - 1].end_time;
    }
    form.setFieldsValue({ rows: updatedRows });
    // const rows = form.getFieldValue("rows").filter((row) => row.key !== key);
    // form.setFieldsValue({ rows });
  };

  const handleEndTimeChange = (index: number) => {
    const rows = form.getFieldValue("rows");
    const currEle = rows[index];
    const nextEle = rows[index + 1];
    if (nextEle) {
      nextEle["start_time"] = currEle["end_time"];
      rows.splice(index + 1, 1, nextEle);
      //   form.setFieldsValue({});
    }
  };

  const handleStartTimeChange = (index: number) => {
    const rows = form.getFieldValue("rows");
    const currEle = rows[index];
    currEle["end_time"] = currEle["start_time"];
    rows.splice(index, 1, currEle);
  };

  return (
    <DayFormatComponent
      sideBarData={sideBarData}
      handleDayFormatClick={handleDayFormatClick}
      tableData={tableData?.day_format_sessions}
      heading={tableData?.name}
      footer={getFooterData(tableData?.weekly_off)}
      handleToggleSwitch={handleToggleSwitch}
      toggleSwitch={toggleSwitch}
      isActiveDashboard={isActiveDashboard}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      handleOnCancel={handleOnCancel}
      form={form}
      handleFormSubmit={handleFormSubmit}
      selectedEducationalUnit={selectedEducationalUnit}
      orgType={orgType}
      formName={formName}
      actionListArray={actionListArray}
      isEditDeleteModalOpen={isEditDeleteModalOpen}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      toggleEditDeleteModal={toggleEditDeletePopOverOpen}
      selectedAction={selectedAction}
      isOpen={isEditModalOpened}
      isDeleteAction={isDeleteAction}
      handleOnEditSubmit={handleOnEditSubmit}
      handleOnDeleteSubmit={handleOnDeleteSubmit}
      dayFormatName={tableData?.name}
      handleAddSession={handleAddSession}
      handleAddRecess={handleAddRecess}
      handleDeleteRow={handleDeleteRow}
      handleEndTimeChange={handleEndTimeChange}
      handleStartTimeChange={handleStartTimeChange}
      isSearchEmpty={isSearchEmpty}
      setIsSearchEmpty={setIsSearchEmpty}
    />
  );
};

export default ActiveTabComponent;
