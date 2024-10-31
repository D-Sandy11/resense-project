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

import { IReligionsModalBody } from "@/features/Employees/EmployeesSettings/Masters/Religions/Religions";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Text } = AntdTypography;
const { Item, List } = AntdForm;

const ReligionsModalBody: React.FC<IReligionsModalBody> = ({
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
        religions: [{ name: initialValues?.name || "" }],
      };
      form.setFieldsValue(transformedInitialValues);
    } else {
      form.setFieldsValue({ religions: [""] });
    }
  }, [form, initialValues, isEditAction, isDeleteAction]);

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} <Text strong>{initialValues?.name} </Text>
            {translator("employeeMasters.religions.index")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdCard className="rs-ord-add-card-custom">
            <AntdFlex className="pt-1 px-1">
              <CustomAsteriskMark value={translator("employeeMasters.religions.index")} />
            </AntdFlex>
            <List name="religions">
              {(fields, { add, remove }) => (
                <>
                  {fields.map((field, index) => (
                    <AntdRow gutter={24} key={field.key} className="px-1 pt-1">
                      <AntdCol span={20}>
                        <Item
                          key={field.key}
                          name={[field.name, "name"]}
                          validateTrigger={["onChange", "onBlur"]}
                          rules={[{ required: true, message: translator("employeeMasters.religions.entReligionVal") }]}
                        >
                          <AntdInput placeholder={translator("employeeMasters.religions.entReligion")} />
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
                        {translator("employeeMasters.religions.addReligion")}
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

export default ReligionsModalBody;
