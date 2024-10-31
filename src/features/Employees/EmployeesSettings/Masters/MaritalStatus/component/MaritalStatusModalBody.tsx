import React, { useEffect } from "react";

import { DELETE_BUTTON } from "@/assets/all-svg";
import { PlusOutlined } from "@/core/AntdIconsWrappers";

import {
  AntdButton,
  AntdCard,
  AntdCol,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdTypography,
} from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { IMaritalStatusModalBody } from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/MaritalStatus";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Text } = AntdTypography;
const { Item, List } = AntdForm;

const MaritalStatusModalBody: React.FC<IMaritalStatusModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  isDeleteAction,
  isEditAction,
  initialValues,
}) => {
  useEffect(() => {
    if (isEditAction || isDeleteAction) {
      // Transform and set initial values using form.setFieldsValue
      const transformedInitialValues = {
        marital_status: [{ name: initialValues?.name || "" }],
      };
      form.setFieldsValue(transformedInitialValues);
    } else {
      form.setFieldsValue({ marital_status: [""] });
    }
  }, [form, initialValues, isEditAction, isDeleteAction]);

  return (
    <AntdForm
      form={form}
      layout="vertical"
      name={formName}
      onFinish={handleFormSubmit}
      initialValues={
        isEditAction || isDeleteAction ? { marital_status: [`${initialValues?.name}`] } : { marital_status: [""] }
      }
    >
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} <Text strong>{initialValues?.name} </Text>
            {translator("employeeMasters.maritalStatus.index")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdCard className="rs-ord-add-card-custom">
            <AntdFlex className="pt-1 px-1">
              <CustomAsteriskMark value={translator("employeeMasters.maritalStatus.index")} />
            </AntdFlex>
            <List name="marital_status">
              {(fields, { add, remove }) => (
                <>
                  {fields.map((field, index) => (
                    <AntdRow gutter={24} key={field.key} className="px-1 pt-1">
                      <AntdCol span={20}>
                        <Item
                          key={field.key}
                          name={[field.name, "name"]}
                          validateTrigger={["onChange", "onBlur"]}
                          rules={[{ required: true, message: "Please enter a valid Marital Status." }]}
                        >
                          <AntdInput placeholder="Enter Marital Status" />
                        </Item>
                      </AntdCol>

                      {!isEditAction && fields.length > 1 && index >= 1 && (
                        <AntdCol span={4}>
                          <AntdButton
                            type="text"
                            className="p-0.5"
                            onClick={() => {
                              remove(field.name);
                            }}
                          >
                            <DELETE_BUTTON />
                          </AntdButton>
                        </AntdCol>
                      )}
                    </AntdRow>
                  ))}

                  {!isEditAction && (
                    <AntdFlex className="rs-ord-add-card-footer px-1 py-0.75">
                      <AntdButton
                        type="primary"
                        className="footer-action-btn mr-0.5 blue-hover-btn"
                        icon={<PlusOutlined />}
                        onClick={() => add()}
                      />
                      <AntdTypography.Text className="fs-3 footer-text mx-0.1">
                        {translator("employeeMasters.maritalStatus.addMaritalStatus")}
                      </AntdTypography.Text>
                    </AntdFlex>
                  )}
                </>
              )}
            </List>
          </AntdCard>
        </>
      )}
    </AntdForm>
  );
};

export default MaritalStatusModalBody;
