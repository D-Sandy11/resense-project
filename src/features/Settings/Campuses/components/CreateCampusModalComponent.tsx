import React from "react";

import { AntdCol, AntdFlex, AntdForm, AntdInput, AntdRow, AntdSelect, AntdTypography } from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import translator from "@/i18n/translator";
import { FORM_KEYS } from "@/features/Settings/Campuses/constants";
import { bosCodeRegex } from "@/utils/constants/validateConstant";
import { IEducationalUnitComponent } from "@/features/Settings/Campuses/campuses";

const { NAME, CODE, ESTABLISHMENTYEAR } = FORM_KEYS;

const CreateCampusModalComponent: React.FC<IEducationalUnitComponent> = ({
  form,
  formName,
  isDeleteAction,
  establishmentYearOptions,
  handleOnSubmit,
  deleteModalName,
}) => {
  return (
    <AntdForm layout="vertical" onFinish={handleOnSubmit} name={formName} form={form}>
      {isDeleteAction ? (
        <AntdFlex>
          <AntdTypography.Text>
            {translator("deleteConfirmationModalMsg")}
            <AntdTypography.Text strong>{deleteModalName || ""}</AntdTypography.Text>?
          </AntdTypography.Text>
        </AntdFlex>
      ) : (
        <>
          <AntdRow>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("settings.campuses.label.name")} />
              <AntdForm.Item
                rules={[{ required: true, message: translator("settings.campuses.required.name") }]}
                required
                name={NAME}
              >
                <AntdInput placeholder={translator("settings.campuses.placeholder.name")} />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
          <AntdRow>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("settings.campuses.label.code")} />
              <AntdForm.Item
                rules={[
                  {
                    validator: (_, value) => {
                      if (!value) {
                        return Promise.reject(translator("settings.campuses.required.code"));
                      }
                      if (!bosCodeRegex.test(value)) {
                        return Promise.reject(translator("settings.campuses.required.invalidBosCode"));
                      }
                      return Promise.resolve();
                    },
                  },
                ]}
                name={CODE}
              >
                <AntdInput placeholder={translator("settings.campuses.placeholder.code")} />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
          <AntdRow>
            <AntdCol span={12}>
              <CustomAsteriskMark value={translator("settings.campuses.label.year")} />
              <AntdForm.Item
                rules={[{ required: true, message: translator("settings.campuses.required.year") }]}
                name={ESTABLISHMENTYEAR}
              >
                <AntdSelect
                  options={establishmentYearOptions}
                  placeholder={translator("settings.campuses.placeholder.year")}
                />
              </AntdForm.Item>
            </AntdCol>
          </AntdRow>
        </>
      )}
    </AntdForm>
  );
};

export default CreateCampusModalComponent;
