import React, { useEffect } from "react";

import { ICasteCategoriesModalBody } from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/CasteCategories";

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
import { PlusOutlined } from "@/core/AntdIconsWrappers";
import translator from "@/i18n/translator";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { DELETE_BUTTON } from "@/assets/all-svg";

const { Text } = AntdTypography;
const { Item, List } = AntdForm;

const CasteCategoriesModalBody: React.FC<ICasteCategoriesModalBody> = ({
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
        caste_categories: [{ name: initialValues?.name || "" }],
      };
      form.setFieldsValue(transformedInitialValues);
    } else {
      form.setFieldsValue({ caste_categories: [""] });
    }
  }, [form, initialValues, isEditAction, isDeleteAction]);

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} <Text strong>{initialValues?.name} </Text>
            {translator("employeeMasters.casteCategories.index")} ?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdCard className="rs-ord-add-card-custom">
            <AntdFlex className="pt-1 px-1">
              <CustomAsteriskMark value={translator("employeeMasters.casteCategories.index")} />
            </AntdFlex>
            <List name="caste_categories">
              {(fields, { add, remove }) => (
                <>
                  {fields.map((field, index) => (
                    <AntdRow gutter={24} key={field.key} className="px-1 pt-1">
                      <AntdCol span={20}>
                        <Item
                          key={field.key}
                          name={[field.name, "name"]}
                          validateTrigger={["onChange", "onBlur"]}
                          rules={[
                            { required: true, message: translator("employeeMasters.casteCategories.validation") },
                          ]}
                        >
                          <AntdInput placeholder={translator("employeeMasters.casteCategories.entCasteCategory")} />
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
                        {translator("employeeMasters.casteCategories.addCasteCategory")}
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

export default CasteCategoriesModalBody;
