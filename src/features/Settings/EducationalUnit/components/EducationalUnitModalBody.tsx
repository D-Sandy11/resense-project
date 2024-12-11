import React from "react";

import { AntdCol, AntdFlex, AntdForm, AntdInput, AntdRow, AntdSelect, AntdTypography } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";

import { IEducationalUnitModal } from "@/features/Settings/EducationalUnit/educational";
import { FORM_KEYS } from "@/features/Settings/EducationalUnit/constants";
import { programCodeRegex } from "@/utils/constants/validateConstant";

const { NAME, CODE, ESTABLISHMENT_YEAR, CAMPUS } = FORM_KEYS;

const EducationalUnitModalBody: React.FC<IEducationalUnitModal> = ({
  form,
  formName,
  handleOnSubmit,
  campusList,
  establishmentYearList,
  handleCampusChange,
  isDeleteAction,
  isEditAction,
  deleteEducationalUnitName,
  isUnitRemovable,
}) => {
  return (
    <AntdForm layout="vertical" form={form} name={formName} onFinish={handleOnSubmit}>
      {isDeleteAction ? (
        isUnitRemovable && (
          <AntdFlex>
            <AntdTypography.Text>
              {translator("deleteConfirmationModalMsg")}
              <AntdTypography.Text strong>{deleteEducationalUnitName}</AntdTypography.Text>?
            </AntdTypography.Text>
          </AntdFlex>
        )
      ) : (
        <>
          <AntdRow>
            <AntdCol span={18}>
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
                  className="wp100"
                  placeholder={translator("settings.educationalUnit.modal.namePlaceholder")}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
          <AntdRow>
            <AntdCol span={18}>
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
                    pattern: programCodeRegex,
                    message: translator("settings.educationalUnit.modal.codeInvalid"),
                  },
                ]}
                normalize={(value) => value.toUpperCase()}
              >
                <AntdInput
                  className="wp100"
                  placeholder={translator("settings.educationalUnit.modal.codePlaceholder")}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
          <AntdRow>
            <AntdCol span={18}>
              <CustomAsteriskMark value={translator("settings.educationalUnit.modal.campusLabel")} />
              <AntdForm.Item
                required
                name={CAMPUS}
                rules={[
                  {
                    required: true,
                    message: translator("settings.educationalUnit.modal.campusRequired"),
                  },
                ]}
              >
                <AntdSelect
                  showSearch
                  disabled={isEditAction}
                  filterOption={(input, option) =>
                    typeof option?.label === "string" && option.label.toLowerCase().includes(input.toLowerCase())
                  }
                  className="wp100"
                  onChange={handleCampusChange}
                  options={campusList}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
          <AntdRow>
            <AntdCol span={18}>
              <CustomAsteriskMark value={translator("settings.educationalUnit.modal.EYLabel")} />
              <AntdForm.Item
                required
                name={ESTABLISHMENT_YEAR}
                rules={[
                  {
                    required: true,
                    message: translator("settings.educationalUnit.modal.EYRequired"),
                  },
                ]}
              >
                <AntdSelect className="wp100" options={establishmentYearList} />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </>
      )}
    </AntdForm>
  );
};

export default EducationalUnitModalBody;
