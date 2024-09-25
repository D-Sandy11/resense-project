import React, { useEffect } from "react";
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

import { IMinorQualificationTitleModalBody } from "@/features/Settings/AcademicMasters/MinorQualificationTitles/MinorQualificationTitles";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const MinorQualificationTitleModalBody: React.FC<IMinorQualificationTitleModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  isDeleteAction,
  isEditAction,
  initialValues,
  qualificationList,
  handleEditQualification,
  handleRemoveQualification,
  handleAddQualification,
}) => {
  // Using useEffect to set the form fields when initialValues change (edit action)
  useEffect(() => {
    if (isEditAction && initialValues) {
      form.setFieldsValue({
        [`qualification_title_${initialValues.uid}`]: initialValues.title,
      });
    }
  }, [isEditAction, initialValues, form]);

  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <Text>
            {translator("deleteConfirmationModalMsg")} <Text strong>{initialValues?.title || ""} </Text> ?
          </Text>
        </AntdFlex>
      ) : (
        <AntdFlex vertical={true}>
          <AntdFlex vertical={true} gap={5}>
            {/* Qualification Title Section */}
            <AntdRow gutter={152} className="px-0.5">
              <AntdCol span={17}>
                <AntdCard className="rs-ord-add-card-custom">
                  {isEditAction ? (
                    /* Editing a single qualification title */
                    <AntdRow gutter={24} className="px-1 pt-1">
                      {/* Qualification Title */}
                      <AntdCol span={11}>
                        <CustomAsteriskMark value={translator("settings.academicMasters.minorQualTitle.tit")} />
                        <Item
                          name={`qualification_title_${initialValues?.uid}`}
                          rules={[
                            {
                              required: true,
                              message: translator("settings.academicMasters.minorQualTitle.nameValidation"),
                            },
                          ]}
                        >
                          <AntdInput
                            placeholder={translator("settings.academicMasters.minorQualTitle.placeholder")}
                            value={initialValues?.title}
                            onChange={(e) =>
                              handleEditQualification(initialValues?.uid || "", { title: e.target.value })
                            }
                          />
                        </Item>
                      </AntdCol>
                    </AntdRow>
                  ) : (
                    <>
                      {qualificationList.map((qualification, index) => (
                        <AntdRow gutter={24} key={qualification.uid} className={"px-1 pt-1"}>
                          {/* Qualification Title */}
                          <AntdCol span={11}>
                            {qualificationList[0].uid === qualification.uid && (
                              <CustomAsteriskMark
                                value={translator("settings.academicMasters.minorQualTitle.tableHeader")}
                              />
                            )}
                            <Item
                              name={`qualification_title_${qualification.uid}`}
                              rules={[
                                {
                                  required: true,
                                  message: translator("settings.academicMasters.minorQualTitle.nameValidation"),
                                },
                              ]}
                            >
                              <AntdInput
                                placeholder={translator("settings.academicMasters.minorQualTitle.placeholder")}
                                value={qualification.title}
                                onChange={(e) => handleEditQualification(qualification.uid, { title: e.target.value })}
                              />
                            </Item>
                          </AntdCol>

                          {/* Delete Button */}
                          {!isEditAction && qualificationList.length > 1 && (
                            <AntdCol span={2}>
                              <AntdButton
                                type="text"
                                className="p-0.5"
                                style={index === 0 ? { position: "absolute", top: "23px" } : {}}
                                onClick={() =>
                                  handleRemoveQualification && handleRemoveQualification(qualification.uid)
                                }
                              >
                                <DELETE_BUTTON />
                              </AntdButton>
                            </AntdCol>
                          )}
                        </AntdRow>
                      ))}

                      {/* Add Qualification Button (hide if editing) */}
                      {!isEditAction && (
                        <AntdFlex className="rs-ord-add-card-footer px-1 py-0.75">
                          <AntdButton
                            type="primary"
                            className="footer-action-btn mr-0.5 blue-hover-btn"
                            icon={<PlusOutlined />}
                            onClick={handleAddQualification}
                          />
                          <AntdTypography.Text className="fs-3 footer-text mx-0.1">
                            {translator("settings.academicMasters.minorQualTitle.addNew")}
                          </AntdTypography.Text>
                        </AntdFlex>
                      )}
                    </>
                  )}
                </AntdCard>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </AntdFlex>
      )}
    </AntdForm>
  );
};

export default MinorQualificationTitleModalBody;
