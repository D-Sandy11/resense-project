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
import React, { useEffect } from "react";
import { ISalutationsModalBody } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

const { Text } = AntdTypography;
const { Item, List } = AntdForm;

const SalutationsModalBody: React.FC<ISalutationsModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  isDeleteAction,
  isEditAction,
  initialValues,
  removeField,
  addNewField,
}) => {
  useEffect(() => {
    if (isEditAction || isDeleteAction) {
      // Transform and set initial values using form.setFieldsValue
      const transformedInitialValues = {
        salutations: [{ name: initialValues?.attributes?.name || "" }],
      };
      form.setFieldsValue(transformedInitialValues);
    } else {
      // Set default initial values when not editing or deleting
      form.setFieldsValue({ salutations: [""] });
    }
  }, [form, initialValues, isEditAction, isDeleteAction]);

  return (
    <AntdForm
      form={form}
      layout="vertical"
      name={formName}
      onFinish={handleFormSubmit}
      // initialValues={initialValues={transformedInitialValues}}
      // initialValues={transformedInitialValues}
    >
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {initialValues?.attributes?.name}
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdCard className="rs-ord-add-card-custom">
            <AntdFlex className="pt-1 px-1">
              <CustomAsteriskMark value={translator("employeeMasters.salutations.index")} />
            </AntdFlex>
            <List name="salutations">
              {(fields) => (
                <>
                  {fields.map((field, index) => (
                    <AntdRow gutter={24} key={field.key} className="px-1 pt-1">
                      <AntdCol span={20}>
                        <Item
                          key={field.key}
                          name={[field.name, "name"]}
                          validateTrigger={["onChange", "onBlur"]}
                          rules={[{ required: true, message: "Please enter a valid salutation." }]}
                        >
                          <AntdInput placeholder="Enter Salutation" />
                        </Item>
                      </AntdCol>

                      {!isEditAction && fields.length > 1 && index >= 1 && (
                        <AntdCol span={4}>
                          <AntdButton
                            type="text"
                            className="p-0.5"
                            onClick={() => {
                              // remove(field.name);
                              removeField && removeField(field.name);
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
                        onClick={addNewField}
                      />
                      <AntdTypography.Text className="fs-3 footer-text mx-0.1">
                        {translator("employeeMasters.salutations.addSalutation")}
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

export default SalutationsModalBody;
