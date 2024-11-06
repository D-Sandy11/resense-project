import React, { useEffect } from "react";

import {
  AntdCard,
  AntdCol,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdTypography,
  AntdSelect,
  AntdButton,
  AntdDivider,
} from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { ICastesModalBody } from "@/features/Employees/EmployeesSettings/Masters/Castes/Castes";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { DELETE_BUTTON } from "@/assets/all-svg";

import { PlusOutlined } from "@/core/AntdIconsWrappers";

const { Text } = AntdTypography;
const { Item, List } = AntdForm;

const CastesModalBody: React.FC<ICastesModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  isDeleteAction,
  isEditAction,
  initialValues,
  religionsValueLabelData,
}) => {
  // Mock data for religions, replace with actual data source
  useEffect(() => {
    if (isEditAction || isDeleteAction) {
      // Transform and set initial values using form.setFieldsValue
      const transformedInitialValues = {
        castes: [{ name: initialValues?.name || "", religion_uid: initialValues?.religion_uid }],
      };
      form.setFieldsValue(transformedInitialValues);
    } else {
      form.setFieldsValue({ castes: [""] });
    }
  }, [form, initialValues, isEditAction, isDeleteAction]);

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} <Text strong>{initialValues?.name} </Text>
            {translator("employeeMasters.castes.index")} ?
          </Text>
        </AntdFlex>
      ) : (
        <AntdCard className="rs-ord-add-card-custom">
          <List name="castes">
            {(fields, { add, remove }) => (
              <>
                {fields.map((field, index) => (
                  <>
                    <AntdRow gutter={24} key={field.key} className="px-1 pt-1">
                      <AntdCol span={12}>
                        <Item
                          name={[field.name, "religion_uid"]}
                          rules={[{ required: true, message: translator("employeeMasters.castes.val2") }]}
                          initialValue={isEditAction && initialValues?.religion_uid}
                          label={
                            index === 0 ? (
                              <CustomAsteriskMark value={translator("employeeMasters.castes.religion")} />
                            ) : null
                          }
                          className="mb-0"
                          required={false}
                          validateTrigger={["onBlur"]}
                        >
                          <AntdSelect
                            placeholder={translator("employeeMasters.castes.selReligion")}
                            options={religionsValueLabelData}
                            filterOption={(input, option) => {
                              const label = String(option?.label); // Cast to string
                              return label.toLowerCase().includes(input.toLowerCase());
                            }}
                            showSearch
                            disabled={isEditAction}
                          />
                        </Item>
                      </AntdCol>
                      <AntdCol span={10}>
                        <Item
                          name={[field.name, "name"]}
                          rules={[{ required: true, message: translator("employeeMasters.castes.val1") }]}
                          label={
                            index === 0 ? (
                              <CustomAsteriskMark value={translator("employeeMasters.castes.caste")} />
                            ) : null
                          }
                          required={false}
                          className="mb-0"
                        >
                          <AntdInput placeholder={translator("employeeMasters.castes.entCaste")} />
                        </Item>
                      </AntdCol>

                      {!isEditAction && fields.length > 1 && index >= 1 && (
                        <AntdCol span={2}>
                          <AntdButton
                            type="text"
                            onClick={() => {
                              remove(field.name);
                            }}
                          >
                            <DELETE_BUTTON />
                          </AntdButton>
                        </AntdCol>
                      )}
                    </AntdRow>

                    <AntdDivider className="mb-0" />
                  </>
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
                      {translator("employeeMasters.castes.addCaste")}
                    </AntdTypography.Text>
                  </AntdFlex>
                )}
              </>
            )}
          </List>
        </AntdCard>
      )}
    </AntdForm>
  );
};

export default CastesModalBody;
