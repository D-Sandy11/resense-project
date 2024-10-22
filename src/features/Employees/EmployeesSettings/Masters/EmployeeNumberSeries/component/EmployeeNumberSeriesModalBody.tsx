import {
  AntdCol,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdSelect,
  AntdSwitch,
  AntdTypography,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import React from "react";
import { IEmployeeNumberSeriesModalBody } from "../EmployeeNumberSeries";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { digitsOptions } from "../utils";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const EmployeeNumberSeriesModalBody: React.FC<IEmployeeNumberSeriesModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  //   isEditAction,
  isDeleteAction,
  initialValues,
}) => {
  return (
    <AntdForm
      form={form}
      layout="vertical"
      name={formName}
      onFinish={handleFormSubmit}
      //   initialValues={isEditAction || isDeleteAction ? { religion: [`${initialValues.name}`] } : { religion: [""] }}
    >
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {initialValues?.name}
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdFlex vertical={true}>
            <AntdFlex vertical={true} gap={5}>
              <AntdRow gutter={152} className="px-0.5">
                {/* Series Name Input Box */}
                <AntdCol span={12} className="mb-0">
                  <Item
                    name="name"
                    rules={[{ required: true, message: translator("employeeMasters.employeeNumberSeries.serVal") }]}
                    label={<CustomAsteriskMark value={translator("employeeMasters.employeeNumberSeries.serName")} />}
                    className="mb-0"
                    required={false}
                    validateTrigger={["onBlur"]}
                  >
                    <AntdInput placeholder={translator("employeeMasters.employeeNumberSeries.entSerName")} />
                  </Item>
                </AntdCol>

                {/* Status Boolean Checkbox */}
                <AntdCol span={12} className="mb-0">
                  <Item
                    name="status"
                    rules={[{ required: true, message: translator("employeeMasters.employeeNumberSeries.statusVal") }]}
                    label={<CustomAsteriskMark value={translator("employeeMasters.employeeNumberSeries.status")} />}
                    className="mb-0"
                    required={false}
                    validateTrigger={["onBlur"]}
                  >
                    <AntdSwitch
                      checkedChildren={translator("employeeMasters.employeeNumberSeries.active")}
                      unCheckedChildren={translator("employeeMasters.employeeNumberSeries.inactive")}
                    />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>

            {/* Description Text area field */}
            <AntdFlex vertical={true} gap={5}>
              <AntdRow gutter={152} className="px-0.5">
                <AntdCol span={24} className="mb-0">
                  <Item
                    name="description"
                    rules={[{ required: true, message: translator("employeeMasters.employeeNumberSeries.descVal") }]}
                    label={<CustomAsteriskMark value={translator("employeeMasters.employeeNumberSeries.desc")} />}
                    validateTrigger={["onBlur"]}
                    required={false}
                    className="mb-0"
                  >
                    <AntdInput.TextArea rows={4} maxLength={800} />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>

            {/* Prefix and digits in number */}
            <AntdFlex vertical={true} gap={5}>
              <AntdRow gutter={152} className="px-0.5">
                <AntdCol span={12} className="mb-0">
                  <Item
                    name="prefix"
                    rules={[{ required: true, message: translator("employeeMasters.employeeNumberSeries.prefixVal") }]}
                    label={<CustomAsteriskMark value={translator("employeeMasters.employeeNumberSeries.prefix")} />}
                    validateTrigger={["onBlur"]}
                    required={false}
                    className="mb-0"
                  >
                    <AntdInput placeholder={translator("employeeMasters.employeeNumberSeries.entPrefix")} />
                  </Item>
                </AntdCol>

                <AntdCol span={12} className="mb-0">
                  <Item
                    name="digit"
                    rules={[{ required: true, message: translator("employeeMasters.employeeNumberSeries.digitsVal") }]}
                    label={<CustomAsteriskMark value={translator("employeeMasters.employeeNumberSeries.digits")} />}
                    validateTrigger={["onBlur"]}
                    required={false}
                    className="mb-0"
                  >
                    <AntdSelect
                      placeholder={translator("employeeMasters.employeeNumberSeries.selDigits")}
                      options={digitsOptions()}
                    />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>

            <AntdFlex vertical={true} gap={5}>
              <AntdRow gutter={152} className="px-0.5">
                <AntdCol span={12} className="mb-0">
                  <Item
                    name="next_number"
                    label={<CustomAsteriskMark value={translator("employeeMasters.employeeNumberSeries.nextNumber")} />}
                    validateTrigger={["onBlur"]}
                    required={false}
                    className="mb-0"
                  >
                    <AntdInput placeholder={translator("employeeMasters.employeeNumberSeries.nextNumberPlaceholder")} />
                  </Item>
                </AntdCol>

                <AntdCol span={12} className="mb-0">
                  <Item
                    name="next_preview"
                    label={
                      <CustomAsteriskMark value={translator("employeeMasters.employeeNumberSeries.nextPreview")} />
                    }
                    validateTrigger={["onBlur"]}
                    // required={false}
                    className="mb-0"
                  >
                    <AntdInput
                      disabled={true}
                      placeholder={translator("employeeMasters.employeeNumberSeries.nextPreview")}
                    />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default EmployeeNumberSeriesModalBody;
