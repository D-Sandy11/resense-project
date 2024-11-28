import React, { useEffect } from "react";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import {
  AntdCol,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdSelect,
  AntdTable,
  AntdButton,
  AntdFlex,
  AntdTypography,
  AntdTimePicker,
} from "@/core/AntdWrappers";
import { DeleteFilled } from "@/core/AntdIconsWrappers";
import translator from "@/i18n/translator";

import { UNIVERSITY } from "@/features/Settings/constants";

import {
  DELETE_FORM,
  EDUCATIONAL_UNIT,
  NAME,
  TableInitialValue,
  TimePickerFormat,
  WEEKLYOFF,
  weeklyOffOptions,
} from "@/features/Academics/TimeTable/DayFormatSettings/constants";
import { ICreateDayFormatModal, IRows } from "@/features/Academics/TimeTable/DayFormatSettings/DayformatSettings";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const CreateDayFormatModal: React.FC<ICreateDayFormatModal> = ({
  form,
  formName,
  handleFormSubmit,
  selectedEducationalUnit,
  orgType,
  dayFormatName,
  handleAddSession,
  handleAddRecess,
  handleDeleteRow,
  handleEndTimeChange,
  handleStartTimeChange,
}) => {
  useEffect(() => {
    if (!form.getFieldValue("rows")) {
      form.setFieldsValue({ rows: TableInitialValue });
    }
  }, [form]);

  return (
    <AntdForm form={form} layout="horizontal" name={formName} onFinish={handleFormSubmit}>
      {formName === DELETE_FORM ? (
        <AntdFlex>
          <Item>
            <Text>
              {translator("deleteConfirmationModalMsg")}
              <Text strong>{dayFormatName}</Text>?
            </Text>
          </Item>
        </AntdFlex>
      ) : (
        <>
          <AntdRow>
            {orgType === UNIVERSITY && (
              <AntdCol span={12}>
                <CustomAsteriskMark value={translator("academicHolidays.modal.educationalUnit")} />
                <Item
                  required
                  name={EDUCATIONAL_UNIT}
                  initialValue={selectedEducationalUnit}
                  rules={[{ required: true, message: translator("academicHolidays.required.educationalUnit") }]}
                >
                  <AntdSelect
                    className="wp100"
                    placeholder={translator("academicHolidays.placeholder.selectEducationaList")}
                    value={selectedEducationalUnit}
                    disabled
                  />
                </Item>
              </AntdCol>
            )}
          </AntdRow>
          <AntdRow>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("dayFormats.modal.name")} />
              <Item required name={NAME} rules={[{ required: true, message: translator("dayFormats.required.name") }]}>
                <AntdInput placeholder={translator("dayFormats.placeholder.name")} />
              </Item>
            </AntdCol>
          </AntdRow>
          <AntdRow>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("dayFormats.modal.weeklyoff")} />
              <Item
                required
                name={WEEKLYOFF}
                rules={[{ required: true, message: translator("dayFormats.required.weeklyoff") }]}
              >
                <AntdSelect
                  className="wp100"
                  placeholder={translator("dayFormats.placeholder.weeklyoff")}
                  options={weeklyOffOptions}
                  mode="multiple"
                  maxCount={6}
                />
              </Item>
            </AntdCol>
          </AntdRow>
          <AntdForm.List name="rows">
            {(fields) => (
              <>
                <AntdTable
                  dataSource={fields}
                  columns={[
                    {
                      title: translator("dayFormats.tableHeadings.type"),
                      key: "name",
                      dataIndex: "name",
                      width: "20%",
                      render: (_, record) => (
                        <Item name={[record.name, "name"]}>{form.getFieldValue(["rows", record.name, "name"])}h1</Item>
                      ),
                    },
                    {
                      title: translator("dayFormats.tableHeadings.startTime"),
                      key: "start_time",
                      width: "15%",
                      dataIndex: "start_time",
                      render: (_, record, index) => (
                        <Item
                          name={[record.name, "start_time"]}
                          rules={[{ required: true, message: "Please enter a start time" }]}
                        >
                          <AntdTimePicker onChange={() => handleStartTimeChange(index)} format={TimePickerFormat} />
                        </Item>
                      ),
                    },
                    {
                      title: translator("dayFormats.tableHeadings.endTime"),
                      key: "end_time",
                      width: "15%",
                      dataIndex: "end_time",
                      render: (_, record, index) => (
                        <Item
                          name={[record.name, "end_time"]}
                          rules={[{ required: true, message: "Please enter an end time" }]}
                        >
                          <AntdTimePicker onChange={() => handleEndTimeChange(index)} format={TimePickerFormat} />
                        </Item>
                      ),
                    },
                    {
                      title: "Actions",
                      key: "actions",
                      width: "40%",

                      render: (_v, _record, index) => {
                        return (
                          <Item>
                            <AntdButton onClick={() => handleAddSession(index)}>
                              {translator("dayFormats.button.addSession")}
                            </AntdButton>
                            <AntdButton onClick={() => handleAddRecess(index)} style={{ margin: "0 8px" }}>
                              {translator("dayFormats.button.addRecess")}
                            </AntdButton>
                            <AntdButton
                              onClick={() => handleDeleteRow(index)}
                              disabled={
                                form.getFieldValue("rows")[index].name.includes("Session") && // Only disable for sessions
                                form.getFieldValue("rows").filter((ele: IRows) => ele.name.includes("Session"))
                                  .length === 1
                              }
                              danger
                            >
                              <DeleteFilled />
                            </AntdButton>
                          </Item>
                        );
                      },
                    },
                  ]}
                  rowKey="key"
                  pagination={false}
                />
              </>
            )}
          </AntdForm.List>
        </>
      )}
    </AntdForm>
  );
};

export default CreateDayFormatModal;
