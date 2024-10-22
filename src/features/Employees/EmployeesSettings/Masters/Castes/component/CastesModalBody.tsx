import React from "react";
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
import { ICastesModalBody } from "../Castes";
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
}) => {
  // Mock data for religions, replace with actual data source
  const religions = [
    { value: "hinduism", label: "Hinduism" },
    { value: "islam", label: "Islam" },
    { value: "christianity", label: "Christianity" },
    // Add more religions as needed
  ];

  return (
    <AntdForm
      form={form}
      layout="vertical"
      name={formName}
      onFinish={handleFormSubmit}
      initialValues={
        isEditAction || isDeleteAction ? initialValues : { caste: [{ religion_uid: undefined, caste: "" }] }
      }
    >
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} {initialValues?.caste}
          </Text>
        </AntdFlex>
      ) : (
        <AntdCard className="rs-ord-add-card-custom">
          <List name="caste">
            {(fields, { add, remove }) => (
              <>
                {fields.map((field, index) => (
                  <>
                    <AntdRow gutter={24} key={field.key} className="px-1 pt-1">
                      <AntdCol span={12}>
                        <Item
                          name={[field.name, "religion_uid"]}
                          rules={[{ required: true, message: translator("employeeMasters.castes.val2") }]}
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
                            options={religions}
                          />
                        </Item>
                      </AntdCol>
                      <AntdCol span={10}>
                        <Item
                          name={[field.name, "caste"]}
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
