import React from "react";

import { AntdCol, AntdDatePicker, AntdForm, AntdInput, AntdRow, AntdSelect } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { DATE, EDU_UNIT, NAME, YEAR } from "../constants";
import { IAcademicHolidaysCreateModalBody } from "../AcademicHolidays";
import { UNIVERSITY } from "@/features/Settings/constants";

const CreateGeneralSessionModal: React.FC<IAcademicHolidaysCreateModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  educationalUnitData,
  establishmentYearsOptions,
  setCalendarYear,
  dateRange,
  orgType,
}) => {
  return (
    <AntdForm form={form} layout="horizontal" name={formName} onFinish={handleFormSubmit}>
      <AntdRow>
        {orgType === UNIVERSITY && (
          <AntdCol span={12}>
            <CustomAsteriskMark value={translator("academicHolidays.modal.educationalUnit")} />
            <AntdForm.Item
              required
              name={EDU_UNIT}
              rules={[
                {
                  required: true,
                  message: translator("timetable.errorMessage.generalSessionRequired"),
                },
              ]}
            >
              <AntdSelect
                className="wp100"
                placeholder={translator("employee.employeeRecord.modal.genderPlaceholder")}
                options={educationalUnitData}
              />
            </AntdForm.Item>
          </AntdCol>
        )}
      </AntdRow>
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
              options={establishmentYearsOptions}
              onChange={(e) => {
                setCalendarYear(e);
              }}
            />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
      <AntdRow>
        <AntdCol span={12}>
          <CustomAsteriskMark value={translator("academicHoliday.modal.holidayName")} />
          <AntdForm.Item
            required
            name={NAME}
            rules={[
              {
                required: true,
                message: translator("timetable.errorMessage.generalSessionRequired"),
              },
            ]}
            normalize={(value) => value?.toUpperCase()}
          >
            <AntdInput placeholder={translator("academicholiday.placeholder.creategeneralSessionplaceholder")} />
          </AntdForm.Item>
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
    </AntdForm>
  );
};

export default CreateGeneralSessionModal;
