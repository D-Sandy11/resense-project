import React from "react";

import {
  AntdCol,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdFlex,
  AntdTypography,
  AntdSelect,
  AntdDatePicker,
} from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";
import { humanizeText } from "@/utils/textUtils";

import { DATE, EDU_UNIT, NAME, YEAR } from "../constants";
import { IAcademicHolidaysActionsModal } from "../AcademicHolidays";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const AcademicHolidaysActionPopoverComponent: React.FC<IAcademicHolidaysActionsModal> = ({
  formName,
  form,
  initialValues,
  isDeleteAction,
  handleFormSubmit,
  dateRange,
  isUniversity,
}) => {
  return (
    <AntdForm form={form} layout="vertical" initialValues={initialValues} name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {humanizeText(initialValues?.name || "")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical={true}>
            <AntdFlex vertical={true}>
              {isUniversity && (
                <AntdRow>
                  <AntdCol span={12}>
                    <CustomAsteriskMark value={translator("academicHolidays.modal.educationalUnit")} />
                    <Item
                      name={EDU_UNIT}
                      rules={[
                        { required: true, message: translator("timetable.validationMessage.edit") },
                        {
                          validator: (_, value) => {
                            if (!value) {
                              return Promise.resolve();
                            }
                            // if (VALIDATE_START_WITH_NUMBER.test(value)) {
                            //   return Promise.reject(translator("timetable.validationMessage.startWithNumber"));
                            // }
                            return Promise.resolve();
                          },
                        },
                      ]}
                    >
                      <AntdSelect
                        disabled
                        placeholder={translator("timetable.placeholder.editgeneralSessionplaceholder")}
                      />
                    </Item>
                  </AntdCol>
                </AntdRow>
              )}

              <AntdRow>
                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("academicHoliday.modal.year")} />
                  <AntdForm.Item
                    required
                    name={YEAR}
                    rules={[
                      {
                        required: true,
                        message: translator("timetable.errorMessage.generalSessionRequired"),
                      },
                    ]}
                    // normalize={(value) => value?.toUpperCase()}
                  >
                    <AntdSelect
                      className="wp100"
                      placeholder={translator("employee.employeeRecord.modal.genderPlaceholder")}
                      disabled
                    />
                  </AntdForm.Item>
                </AntdCol>
              </AntdRow>

              <AntdRow className="px-0.5">
                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("academicHoliday.modal.holidayName")} />
                  <Item
                    name={NAME}
                    rules={[
                      { required: true, message: translator("timetable.validationMessage.edit") },
                      {
                        validator: (_, value) => {
                          if (!value) {
                            return Promise.resolve();
                          }
                          // if (VALIDATE_START_WITH_NUMBER.test(value)) {
                          //   return Promise.reject(translator("timetable.validationMessage.startWithNumber"));
                          // }
                          return Promise.resolve();
                        },
                      },
                    ]}
                  >
                    <AntdInput placeholder={translator("timetable.placeholder.editgeneralSessionplaceholder")} />
                  </Item>
                </AntdCol>
              </AntdRow>
              <AntdRow>
                <AntdCol span={12}>
                  <CustomAsteriskMark value={translator("academicholidays.modal.date")} />
                  <AntdForm.Item
                    required
                    name={DATE}
                    rules={[
                      {
                        required: true,
                        message: translator("timetable.errorMessage.generalSessionRequired"),
                      },
                    ]}
                  >
                    <AntdDatePicker
                      className="wp100"
                      format="DD-MM-YYYY"
                      minDate={dateRange?.minDate}
                      maxDate={dateRange?.maxDate}
                      placeholder={translator("employee.employeeRecord.modal.appointmentDatePlaceholder")}
                    />
                  </AntdForm.Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default AcademicHolidaysActionPopoverComponent;
