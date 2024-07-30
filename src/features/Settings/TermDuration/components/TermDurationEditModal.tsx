import React from "react";

import { AntdFlex, AntdForm, Typography, AntdCheckbox, AntdCol, AntdRow } from "@/core/AntdWrappers";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import TermDurationSection from "@/features/Settings/TermDuration/components/TermDurationSection";

import translator from "@/i18n/translator";

import { ITermDurationEditModal } from "@/features/Settings/TermDuration/termDuration";

const { Text } = Typography;

const TermDurationEditForm: React.FC<ITermDurationEditModal> = ({ setFieldValue, values, errors, touched }) => {
  const renderTermDurationSections = () => {
    const terms = values.academicPattern === "trimester" ? ["term1", "term2", "term3"] : ["term1", "term2"];

    return terms.map((term) => (
      <TermDurationSection
        key={term}
        term={term}
        values={values}
        errors={errors}
        touched={touched}
        setFieldValue={setFieldValue}
      />
    ));
  };

  return (
    <AntdForm layout="vertical">
      <AntdRow gutter={[20, 20]} className="mb-1.5">
        <AntdCol span={12}>
          <CustomAsteriskMark value={translator("settings.termDuration.academicYear")} />
          <Text className="form-text fs-4">{values.academicYear}</Text>
        </AntdCol>
        <AntdCol span={12}>
          <AntdFlex vertical>
            <CustomAsteriskMark value={translator("settings.termDuration.educationLevels")} />
            <Text className="form-text fs-4">{values.educationLevelLabel}</Text>
          </AntdFlex>
        </AntdCol>
        <AntdCol span={12}>
          <AntdFlex vertical>
            <CustomAsteriskMark value={translator("settings.termDuration.termType")} />
            <Text className="form-text fs-4">{values.termType}</Text>
          </AntdFlex>
        </AntdCol>
        <AntdCol span={12}>
          <AntdFlex vertical>
            <CustomAsteriskMark value={translator("settings.termDuration.academicPattern")} />
            <Text className="form-text fs-4">{values.academicPattern}</Text>
          </AntdFlex>
        </AntdCol>
      </AntdRow>

      {renderTermDurationSections()}

      <AntdCheckbox checked={values.applyToAll} onChange={(e) => setFieldValue("applyToAll", e.target.checked)}>
        {translator("settings.termDuration.checkboxText")}
      </AntdCheckbox>
    </AntdForm>
  );
};

export default TermDurationEditForm;
