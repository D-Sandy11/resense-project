import React, { useEffect } from "react";

import {
  AntdCol,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdFlex,
  AntdDivider,
  AntdTypography,
  AntdCard,
  AntdSelect,
  AntdButton,
} from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import { VALIDATE_START_WITH_NUMBER } from "@/features/Academics/CourseManagement/constants";
import { IElectiveSpecializationModalBody } from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";

import { DELETE_BUTTON } from "@/assets/all-svg";
import { PlusOutlined } from "@/core/AntdIconsWrappers";

const { Text } = AntdTypography;
const { Item, List } = AntdForm;

const ElectiveSpecializationModalBody: React.FC<IElectiveSpecializationModalBody> = ({
  formName,
  form,
  initialValues,
  isDeleteAction,
  handleFormSubmit,
  isEditAction,
  sub_faculties,
}) => {
  // Mock data for elective specialization, replace with actual data source
  useEffect(() => {
    const resetFormValues = () => {
      if (isEditAction || isDeleteAction) {
        const transformedInitialValues = {
          elective_specializations: [
            { name: initialValues?.name || "", subfaculty_key: initialValues?.subfaculty_key || "" },
          ],
        };
        form.setFieldsValue(transformedInitialValues);
      } else {
        form.setFieldsValue({ elective_specializations: [""] });
      }
    };

    resetFormValues();
  }, [form, initialValues, isEditAction, isDeleteAction]);

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {initialValues?.name || ""}?
          </Text>
        </AntdFlex>
      ) : (
        <>
          <AntdCard className="rs-ord-add-card-custom">
            <List name="elective_specializations">
              {(fields, { add, remove }) => (
                <>
                  {fields.map((field, index) => (
                    <>
                      <AntdRow gutter={24} key={field.key} className="px-1 pt-1">
                        <AntdCol span={12}>
                          <Item
                            name={[field.name, "subfaculty_key"]}
                            rules={[
                              {
                                required: true,
                                message: translator("courseMaster.elective_specialization.selectSubFaculty"),
                              },
                            ]}
                            initialValue={isEditAction && initialValues?.subfaculty_key}
                            label={
                              index === 0 ? (
                                <CustomAsteriskMark value={translator("courseMaster.category.sub_faculty")} />
                              ) : null
                            }
                            className="mb-0"
                            required={false}
                            validateTrigger={["onBlur"]}
                          >
                            <AntdSelect
                              placeholder={translator("courseMaster.elective_specialization.selSubFaculty")}
                              options={sub_faculties}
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
                            rules={[
                              {
                                required: true,
                                message: translator("courseMaster.elective_specialization.validation.name"),
                              },
                              {
                                validator: (_, value) => {
                                  if (!value) {
                                    return Promise.resolve();
                                  }
                                  if (VALIDATE_START_WITH_NUMBER.test(value)) {
                                    return Promise.reject(translator("courseMaster.validations.startWithNumber"));
                                  }

                                  return Promise.resolve();
                                },
                              },
                            ]}
                            label={
                              index === 0 ? (
                                <CustomAsteriskMark
                                  value={translator("courseMaster.elective_specialization.elective_specialization")}
                                />
                              ) : null
                            }
                            required={false}
                            className="mb-0"
                          >
                            <AntdInput placeholder={translator("courseMaster.elective_specialization.addPlacholder")} />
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
                        {translator("courseMaster.elective_specialization.addNewElectiveSpecialization")}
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

export default ElectiveSpecializationModalBody;
