import React, { useEffect } from "react";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import {
  AntdCol,
  AntdForm,
  AntdInput,
  AntdSelect,
  AntdTable,
  AntdButton,
  AntdFlex,
  AntdTypography,
  AntdTimePicker,
  AntdDivider,
  AntdTooltip,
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
import { nameRegx } from "@/utils/constants/validateConstant";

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
          <AntdFlex gap="small" wrap>
            {orgType === UNIVERSITY && (
              <AntdCol span={10}>
                <AntdTooltip className="mb-0.25">
                  <Text className="fs-3 form-label-text mb-0.5 d-block">
                    {translator("academicHolidays.modal.educationalUnit")}{" "}
                  </Text>
                </AntdTooltip>
                <Item
                  required
                  name={EDUCATIONAL_UNIT}
                  rules={[{ required: true, message: translator("academicHolidays.required.educationalUnit") }]}
                >
                  <AntdInput
                    className="wp100"
                    style={{ backgroundColor: "#FFF", border: "0px", color: "#000", padding: "0px" }}
                    placeholder={translator("academicHolidays.placeholder.selectEducationaList")}
                    value={selectedEducationalUnit.label}
                    disabled
                  />
                </Item>
              </AntdCol>
            )}
            <AntdCol span={10}>
              <CustomAsteriskMark value={translator("dayFormats.modal.name")} />
              <Item
                required
                name={NAME}
                rules={[
                  { required: true, message: translator("dayFormats.required.name") },
                  {
                    pattern: nameRegx,
                    message: translator("settings.academicMasters.programStructure.programStructureNameAlphabetOnly"),
                  },
                  {
                    max: 40,
                    message: translator("dayFormats.required.nameErrorMax"),
                  },
                ]}
              >
                <AntdInput className="wp100" placeholder={translator("dayFormats.placeholder.name")} />
              </Item>
            </AntdCol>
            <AntdCol span={10}>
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
          </AntdFlex>

          <AntdDivider style={{ padding: "0px", marginBottom: "5px", marginTop: "5px" }} />
          <AntdTypography.Title style={{ paddingBottom: "10px" }} level={5}>
            Day Format
          </AntdTypography.Title>
          <AntdForm.List name="rows">
            {(fields) => (
              <>
                <AntdTable
                  dataSource={fields}
                  columns={[
                    {
                      title: <CustomAsteriskMark value={translator("dayFormats.tableHeadings.type")} />,
                      key: "name",
                      dataIndex: "name",
                      width: "20%",
                      render: (_, record) => (
                        <Item name={[record.name, "name"]}>{form.getFieldValue(["rows", record.name, "name"])}</Item>
                      ),
                    },
                    {
                      title: <CustomAsteriskMark value={translator("dayFormats.tableHeadings.startTime")} />,
                      key: "start_time",
                      width: "20%",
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
                      title: <CustomAsteriskMark value={translator("dayFormats.tableHeadings.endTime")} />,
                      key: "end_time",
                      width: "20%",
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
                              style={{ backgroundColor: "inherit", border: "0px" }}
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
