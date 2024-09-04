/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import {
  AntdCol,
  AntdDivider,
  AntdFlex,
  AntdForm,
  AntdRow,
  AntdSelect,
  AntdTypography,
  Typography,
} from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";

import { ISelectOption } from "../../../settings";
import { ACADEMIC_PATTERN_CONSTANTS } from "../../../AcademicMasters/ProgramStructures/constants";
import { FORM_KEYS } from "../../constants";
import { getLabelFromValue } from "@/utils/mapKeyWithLabels";
import { yesOrNoSelectOptions } from "../../../utils";
import { examPatterColumn, termTypesColumns } from "../../utils";
import translator from "@/i18n/translator";

const { Text } = Typography;

const { SEMESTER, TRIMESTER } = ACADEMIC_PATTERN_CONSTANTS;
const { PROGRAM_STRUCTURE, TERM_DISPLAY_PREFERENCE } = FORM_KEYS;

interface IProgramStructureModal {
  isActiveStatus: boolean;
  programStructureData: any;
  programStructureOptions: ISelectOption[];
  handleOnProgramStructure: (value: string) => void;
  selectedProgramStructure: string | null;
  systemConstantsData: any;
  classDetails: any;
  isViewMode: boolean;
}

const ProgramStructureModal: React.FC<IProgramStructureModal> = ({
  isActiveStatus,
  programStructureData,
  programStructureOptions,
  handleOnProgramStructure,
  selectedProgramStructure,
  systemConstantsData,
  classDetails,
  isViewMode,
}) => {
  const isTermDisplayPreference =
    programStructureData?.academic_pattern === SEMESTER || programStructureData?.academic_pattern === TRIMESTER;

  return (
    <>
      <AntdTypography.Title level={5} className="left-align-title">
        {translator("settings.program.programStructure.title")}
      </AntdTypography.Title>
      <AntdRow gutter={16}>
        <AntdCol span={8}>
          <AntdForm.Item
            label={translator("settings.program.programStructure.label.programStructureName")}
            name={PROGRAM_STRUCTURE}
            rules={[
              { required: true, message: translator("settings.program.programStructure.message.programStructure") },
            ]}
          >
            <AntdSelect
              disabled={isActiveStatus || isViewMode}
              options={programStructureOptions}
              onChange={handleOnProgramStructure}
            />
          </AntdForm.Item>
        </AntdCol>
        <AntdCol span={8}>
          <AntdForm.Item
            hidden={!isTermDisplayPreference}
            label={translator("settings.program.programStructure.label.termDisplaypreference")}
            name={TERM_DISPLAY_PREFERENCE}
            rules={[
              {
                required: isTermDisplayPreference,
                message: translator("settings.program.programStructure.message.termDisplaypreference"),
              },
            ]}
          >
            <AntdSelect disabled={isViewMode} options={systemConstantsData?.term_display_pref} />
          </AntdForm.Item>
        </AntdCol>
      </AntdRow>
      <AntdDivider />
      {selectedProgramStructure !== null && (
        <AntdFlex vertical={true}>
          {/* Primary information */}
          <AntdFlex vertical={true} gap={20}>
            <AntdTypography.Text className="fs-5 fw-medium">
              {translator("settings.academicMasters.programStructure.primaryInformation")}
            </AntdTypography.Text>
            <AntdRow gutter={152}>
              <AntdCol span={8}>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {translator("settings.academicMasters.programStructure.programStructureName")}
                </Text>

                <Text className="fs-4 form-text">{programStructureData?.name}</Text>
              </AntdCol>
              <AntdCol span={8}>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {translator("settings.academicMasters.programStructure.programDuration")}
                </Text>

                <Text className="fs-4 form-text">{programStructureData?.duration}</Text>
              </AntdCol>
              <AntdCol span={8}>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {translator("settings.academicMasters.programStructure.noOfClasses")}
                </Text>

                <Text className="fs-4 form-text">{programStructureData?.no_of_classes}</Text>
              </AntdCol>
              <AntdCol span={8}>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {translator("settings.academicMasters.programStructure.academicPattern")}
                </Text>

                <Text className="fs-4 form-text">
                  {getLabelFromValue(programStructureData?.academic_pattern, systemConstantsData?.academic_patterns)}
                </Text>
              </AntdCol>
              <AntdCol span={8}>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {translator("settings.academicMasters.programStructure.academicAndExamPattern")}
                </Text>

                <Text className="fs-4 form-text">
                  {getLabelFromValue(
                    programStructureData?.academic_exam_pattern,
                    systemConstantsData?.academic_exam_patterns,
                  )}
                </Text>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
          <AntdDivider />

          {/* Class Details */}
          <AntdFlex vertical={true} gap={20}>
            <AntdTypography.Text className="fs-5 fw-medium">
              {translator("settings.academicMasters.programStructure.classDetails")}
            </AntdTypography.Text>
            <AntdRow>
              <CustomTable
                dataSource={classDetails}
                columns={examPatterColumn()}
                isPagination={false}
                className="table-with-footer class-details-table"
              />
            </AntdRow>
          </AntdFlex>
          <AntdDivider />

          {/* Internship Details */}
          <AntdFlex vertical={true} gap={12}>
            <AntdTypography.Text className="fs-5 fw-medium">
              {translator("settings.academicMasters.programStructure.internshipDetails")}
            </AntdTypography.Text>
            <AntdRow gutter={152}>
              <AntdCol span={8}>
                <Text className="fs-3 form-label-text d-block mb-0.5">
                  {translator("settings.academicMasters.programStructure.additionalMandatoryInternship")}{" "}
                </Text>

                <Text className="fs-4 form-text">
                  {getLabelFromValue(programStructureData?.additional_internship_required, yesOrNoSelectOptions)}
                </Text>
              </AntdCol>
              {programStructureData?.additional_internship_required === "yes" && (
                <>
                  <AntdCol span={8}>
                    <Text className="fs-3 form-label-text d-block mb-0.5">
                      {translator("settings.academicMasters.programStructure.internshipDuration")}{" "}
                    </Text>

                    <Text className="fs-4 form-text">{programStructureData?.additional_internship_duration}</Text>
                  </AntdCol>
                  {programStructureData?.internship_no_of_credits && (
                    <AntdCol span={8}>
                      <Text className="fs-3 form-label-text d-block mb-0.5">
                        {translator("settings.academicMasters.programStructure.noOfCredits")}{" "}
                      </Text>

                      <Text className="fs-4 form-text">{programStructureData?.internship_no_of_credits}</Text>
                    </AntdCol>
                  )}
                </>
              )}
            </AntdRow>
          </AntdFlex>
          <AntdDivider />

          {/* Promotion Algorithm and Term Types */}
          <AntdFlex vertical={true} gap={12}>
            <AntdTypography.Text className="fs-5 fw-medium">
              {translator("settings.academicMasters.programStructure.promotionAlgorithmAndTermTypes")}
            </AntdTypography.Text>
          </AntdFlex>
          <AntdRow gutter={152}>
            <AntdCol span={8}>
              <Text className="fs-3 form-label-text d-block mb-0.5">
                {translator("settings.academicMasters.programStructure.promotionAlgorithmn")}{" "}
              </Text>

              <Text className="fs-4 form-text">
                {getLabelFromValue(programStructureData?.apply_promotion_algo, yesOrNoSelectOptions)}
              </Text>
            </AntdCol>
          </AntdRow>
          <AntdRow gutter={152}>
            <AntdCol span={8}>
              <CustomTable
                dataSource={programStructureData?.term_type}
                columns={termTypesColumns()}
                isPagination={false}
                className="rs-org-table-with-footer class-details-table"
              />
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      )}
    </>
  );
};

export default ProgramStructureModal;
