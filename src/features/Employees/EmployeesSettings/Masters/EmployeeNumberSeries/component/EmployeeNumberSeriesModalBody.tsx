import React, { useCallback, useEffect } from "react";
import { Rule } from "antd/es/form";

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

import {
  digitsOptions,
  validateNextNumber,
} from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/utils";

import { ACTIVE, INITIAL_VALUES } from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/constants";
import { IEmployeeNumberSeriesModalBody } from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/EmployeeNumberSeries";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const EmployeeNumberSeriesModalBody: React.FC<IEmployeeNumberSeriesModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  isEditAction,
  isDeleteAction,
  initialValues,
}) => {
  useEffect(() => {
    if (isEditAction && initialValues) {
      const paddedNextNumber = initialValues?.next_number
        ? initialValues.next_number.toString().padStart(initialValues.no_of_digits, "0")
        : "";

      form.setFieldsValue({
        name: initialValues?.name,
        prefix: initialValues?.prefix,
        no_of_digits: initialValues?.no_of_digits,
        next_number: initialValues?.next_number,
        status: initialValues?.status === ACTIVE,
        description: initialValues?.description,
        next_preview: `${initialValues?.prefix || ""}${paddedNextNumber}`,
      });
    }
  }, [form, initialValues]);

  // useEffect(() => {
  //   const noOfDigits = form.getFieldValue("no_of_digits");
  //   if (!noOfDigits) {
  //     form.setFieldsValue({ next_number: undefined }); // Clear next_number when no_of_digits is not selected
  //   }
  // }, [form]);

  const updatePreview = useCallback(() => {
    const values = form.getFieldsValue(["prefix", "no_of_digits", "next_number"]);
    const { prefix = "", no_of_digits = 0, next_number = "" } = values;

    if (no_of_digits && next_number) {
      const paddedNumber = next_number.toString().padStart(no_of_digits, "0");
      const preview = `${prefix}${paddedNumber}`;
      form.setFieldsValue({ next_preview: preview });
    } else {
      form.setFieldsValue({ next_preview: "" });
    }
  }, [form]);

  return (
    <AntdForm
      form={form}
      layout="vertical"
      name={formName}
      onFinish={handleFormSubmit}
      initialValues={isEditAction ? initialValues : INITIAL_VALUES}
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
              <AntdRow gutter={152} className="px-0.5 mb-0">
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
                    <AntdInput
                      className="mb-0"
                      placeholder={translator("employeeMasters.employeeNumberSeries.entSerName")}
                    />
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
              <AntdRow gutter={152} className="px-0.5 mt-1">
                <AntdCol span={24} className="mb-0">
                  <Item
                    name="description"
                    rules={[{ required: false, message: translator("employeeMasters.employeeNumberSeries.descVal") }]}
                    label={translator("employeeMasters.employeeNumberSeries.desc")}
                    validateTrigger={["onBlur, onChange"]}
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
              <AntdRow gutter={152} className="px-0.5  mt-1">
                <AntdCol span={12} className="mb-0">
                  <Item
                    name="prefix"
                    rules={[
                      {
                        required: false,
                        message: translator("employeeMasters.employeeNumberSeries.prefixVal"),
                      },
                      {
                        validator: (_, value) =>
                          value && /\s/.test(value)
                            ? Promise.reject(new Error("Prefix cannot contain spaces"))
                            : Promise.resolve(),
                      },
                    ]}
                    // rules={[{ required: true, message: translator("employeeMasters.employeeNumberSeries.prefixVal") }]}
                    label={translator("employeeMasters.employeeNumberSeries.prefix")}
                    validateTrigger={["onBlur"]}
                    required={false}
                    className="mb-0"
                  >
                    <AntdInput
                      placeholder={translator("employeeMasters.employeeNumberSeries.entPrefix")}
                      onChange={() => updatePreview()}
                    />
                  </Item>
                </AntdCol>

                <AntdCol span={12} className="mb-0">
                  <Item
                    name="no_of_digits"
                    rules={[{ required: true, message: translator("employeeMasters.employeeNumberSeries.digitsVal") }]}
                    label={<CustomAsteriskMark value={translator("employeeMasters.employeeNumberSeries.digits")} />}
                    validateTrigger={["onBlur"]}
                    required={false}
                    className="mb-0"
                  >
                    <AntdSelect
                      placeholder={translator("employeeMasters.employeeNumberSeries.selDigits")}
                      options={digitsOptions()}
                      onChange={() => {
                        updatePreview();
                      }}
                    />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>
            <AntdFlex vertical={true} gap={5}>
              <AntdRow gutter={152} className="px-0.5 mt-1">
                {/* Next Number  */}
                <AntdCol span={12} className="mb-0">
                  <Item
                    name="next_number"
                    label={<CustomAsteriskMark value={translator("employeeMasters.employeeNumberSeries.nextNumber")} />}
                    validateTrigger={["onBlur"]}
                    required={false}
                    dependencies={["no_of_digits"]}
                    rules={[
                      {
                        validator: (rule: Rule, value: string) => validateNextNumber(form, rule, value),
                      },
                      { required: true, message: translator("employeeMasters.employeeNumberSeries.nextNumberVal") },
                    ]}
                    className="mb-0"
                  >
                    <AntdInput
                      placeholder={
                        // noOfDigitsSelected ?
                        translator("employeeMasters.employeeNumberSeries.nextNumberPlaceholder")
                        // : translator("employeeMasters.employeeNumberSeries.selDigitsFirst")
                      }
                      onChange={() => {
                        updatePreview();
                        form.validateFields(["next_number"]);
                      }}
                      // disabled={!noOfDigitsSelected}
                    />
                  </Item>
                </AntdCol>

                {/* Next preview */}
                <AntdCol span={12} className="mb-0">
                  <Item
                    name="next_preview"
                    label={
                      <CustomAsteriskMark value={translator("employeeMasters.employeeNumberSeries.nextPreview")} />
                    }
                    validateTrigger={["onBlur"]}
                    className="mb-0"
                  >
                    <AntdInput
                      disabled={true}
                      placeholder={translator("employeeMasters.employeeNumberSeries.nextPreview")}
                    />
                  </Item>
                </AntdCol>
              </AntdRow>
            </AntdFlex>{" "}
          </AntdFlex>
        </>
      )}
    </AntdForm>
  );
};

export default EmployeeNumberSeriesModalBody;
