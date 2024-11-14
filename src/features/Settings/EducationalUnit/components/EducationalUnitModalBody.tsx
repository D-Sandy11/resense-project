import React from "react";

import { AntdCol, AntdFlex, AntdForm, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";

import { IEducationalUnitModal } from "@/features/Settings/EducationalUnit/educational";
import { FORM_KEYS } from "@/features/Settings/EducationalUnit/constants";
import { educationalUnitCodeRegex } from "@/utils/constants/validateConstant";
import { humanizeText } from "@/utils/textUtils";

const { NAME, CODE } = FORM_KEYS;

const EducationalUnitModalBody: React.FC<IEducationalUnitModal> = ({
  form,
  formName,
  handleOnSubmit,
  initialValues,
  isDeleteAction,
  orgName,
}) => {
  return (
    <AntdForm layout="vertical" initialValues={initialValues} form={form} name={formName} onFinish={handleOnSubmit}>
      {isDeleteAction ? (
        <AntdFlex>
          <AntdTypography.Text>
            {translator("deleteConfirmationModalMsg")}{" "}
            <AntdTypography.Text strong>{initialValues?.name || ""}</AntdTypography.Text>?
          </AntdTypography.Text>
        </AntdFlex>
      ) : (
        <>
          <AntdRow>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("settings.educationalUnit.modal.nameLabel")} />
              <AntdForm.Item
                required
                name={NAME}
                rules={[
                  {
                    required: true,
                    message: translator("settings.educationalUnit.modal.nameRequired"),
                  },
                ]}
              >
                <AntdInput
                  placeholder={translator("settings.educationalUnit.modal.namePlaceholder")}
                  disabled={form.getFieldValue("name") === orgName}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
          <AntdRow>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("settings.educationalUnit.modal.codeLabel")} />
              <AntdForm.Item
                required
                name={CODE}
                rules={[
                  {
                    required: true,
                    message: translator("settings.educationalUnit.modal.codeRequired"),
                  },
                  {
                    pattern: educationalUnitCodeRegex,
                    message: translator("settings.educationalUnit.modal.codeInvalid"),
                  },
                ]}
                normalize={(value) => value.toUpperCase()}
              >
                <AntdInput placeholder={translator("settings.educationalUnit.modal.codePlaceholder")} />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </>
      )}
    </AntdForm>
  );
};

export default EducationalUnitModalBody;
