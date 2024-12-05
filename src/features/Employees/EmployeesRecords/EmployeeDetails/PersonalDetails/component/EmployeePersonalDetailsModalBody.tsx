import React from "react";
import { IEmployeePersonalDetailsModalBody } from "../PersonalDetails";
import {
  AntdCol,
  AntdFlex,
  AntdForm,
  AntdInput,
  AntdRow,
  AntdDatePicker,
  AntdTypography,
  AntdSelect,
} from "@/core/AntdWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { validationSchema } from "../../../utils";
import translator from "@/i18n/translator";
import { DATE_FORMAT } from "@/utils/constants/dateConstants";
import dayjs from "dayjs";
import { handicappedDropdownData } from "../utils";
import { numberExp } from "@/utils/constants/validateConstant";

const { Text } = AntdTypography;
const { Item } = AntdForm;

const EmployeePersonalDetailsModalBody: React.FC<IEmployeePersonalDetailsModalBody> = ({
  form,
  formName,
  handleFormSubmit,
  initialValues,
  employeeFormFields,
  religionsDropdownData,
  motherTonguesDropdownData,
  casteCategoriesDropdownData,
  castesDropdownData,
  maritalStatusDropdownData,
}) => {
  return (
    <AntdForm form={form} layout="vertical" name={formName} onFinish={handleFormSubmit} initialValues={initialValues}>
      <AntdFlex vertical={true}>
        <AntdFlex vertical={true} gap={5} className="mt-1 mb-0">
          {/* Dental Details */}
          {initialValues?.include_dental_details && (
            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* Dental Council registration no */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark
                  value={translator("employee.personalDetails.maharashtraStateDentalCouncilRegistrationNo")}
                />
                <Item
                  name="dental_council_reg_no"
                  initialValue={initialValues?.dental_council_reg_no}
                  rules={[validationSchema().dental_council_reg_no[1]]}
                >
                  <AntdInput
                    placeholder={translator("employee.personalDetails.entMaharashtraStateDentalCouncilRegistrationNo")}
                  />
                </Item>
              </AntdCol>

              {/* Medical Council Registration no */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark
                  value={translator("employee.personalDetails.maharashtraMedicalCouncilRegistrationNo")}
                />
                <Item
                  name="medical_council_reg_no"
                  initialValue={initialValues?.medical_council_reg_no}
                  rules={[validationSchema().medical_council_reg_no[1]]}
                >
                  <AntdInput
                    placeholder={translator("employee.personalDetails.entMaharashtraMedicalCouncilRegistrationNo")}
                  />
                </Item>
              </AntdCol>
            </AntdRow>
          )}

          {/* Ayurveda details */}
          {initialValues?.include_ayurveda_details && (
            <AntdRow gutter={152} className="px-0.5 mb-0">
              {/* MCIM Registration No */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.personalDetails.mcimRegistrationNo")} />
                <Item
                  name="mcim_reg_no"
                  initialValue={initialValues?.mcim_reg_no}
                  rules={[validationSchema().mcimRegNoRequired[1]]}
                >
                  <AntdInput placeholder={translator("employee.personalDetails.entMcimRegistrationNo")} />
                </Item>
              </AntdCol>

              {/* NCISM Registration No */}
              <AntdCol span={12} className="mb-0">
                <CustomAsteriskMark value={translator("employee.personalDetails.ncismTeacherCodeNo")} />
                <Item
                  name="ncism_reg_no"
                  initialValue={initialValues?.ncism_reg_no}
                  rules={[validationSchema().ncism_reg_no[1]]}
                >
                  <AntdInput placeholder={translator("employee.personalDetails.entNcismTeacherCodeNo")} />
                </Item>
              </AntdCol>
            </AntdRow>
          )}

          {/* Col 3: Birth Date, Mother Tongue */}
          <AntdRow gutter={152} className="px-0.5 mb-0">
            {/* Birth Date */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.birth_date?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.dateOfBirth")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.dateOfBirth")}
                </Text>
              )}
              <Item
                name="birth_date"
                initialValue={initialValues?.birth_date}
                rules={[validationSchema().birth_date[1]]}
              >
                <AntdDatePicker
                  className="wp100"
                  format={DATE_FORMAT}
                  disabledDate={(current) => current && current > dayjs().endOf("day")}
                />
              </Item>
            </AntdCol>

            {/* Mother Tongue */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.mother_tongue_uid?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.motherTongue")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.motherTongue")}
                </Text>
              )}
              <Item
                name="mother_tongue_uid"
                initialValue={initialValues?.mother_tongue_uid}
                rules={[
                  ...(employeeFormFields?.mother_tongue_uid?.is_require
                    ? validationSchema().mother_tongue
                    : [validationSchema().mother_tongue[1]]),
                ]}
              >
                <AntdSelect
                  options={motherTonguesDropdownData}
                  placeholder={translator("employee.personalDetails.selMotherTongue")}
                  filterOption={(input, option) => {
                    const label = String(option?.label); // Cast to string
                    return label.toLowerCase().includes(input.toLowerCase());
                  }}
                  showSearch
                />
              </Item>
            </AntdCol>
          </AntdRow>

          {/* Col 4: Place Of birth, Religion */}
          <AntdRow gutter={152} className="px-0.5 mb-0">
            {/* Place Of birth */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.birth_place?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.placeOfBirth")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.placeOfBirth")}
                </Text>
              )}
              <Item
                name="birth_place"
                initialValue={initialValues?.birth_place}
                rules={[
                  ...(employeeFormFields?.birth_place?.is_require
                    ? validationSchema().birth_place
                    : [validationSchema().birth_place[1]]),
                ]}
              >
                <AntdInput placeholder={translator("employee.personalDetails.placeOfBirth")} />
              </Item>
            </AntdCol>

            {/* Religion */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.religion_uid?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.religion")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.religion")}
                </Text>
              )}
              <Item
                name="religion_uid"
                initialValue={initialValues?.religion_uid}
                rules={[
                  ...(employeeFormFields?.religion_uid?.is_require
                    ? validationSchema().religion
                    : [validationSchema().religion[1]]),
                ]}
              >
                <AntdSelect
                  options={religionsDropdownData}
                  placeholder={translator("employee.personalDetails.selReligion")}
                  filterOption={(input, option) => {
                    const label = String(option?.label); // Cast to string
                    return label.toLowerCase().includes(input.toLowerCase());
                  }}
                  showSearch
                  onChange={() => {
                    form.setFieldsValue({ caste_uid: undefined });
                  }}
                />
              </Item>
            </AntdCol>
          </AntdRow>

          {/* Col 5: Nationality, Caste */}
          <AntdRow gutter={152} className="px-0.5 mb-0">
            {/* Nationality */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.nationality?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.nationality")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.nationality")}
                </Text>
              )}
              <Item
                name="nationality"
                initialValue={initialValues?.nationality}
                rules={[
                  ...(employeeFormFields?.nationality?.is_require
                    ? validationSchema().nationality
                    : [validationSchema().nationality[1]]),
                ]}
              >
                <AntdInput placeholder={translator("employee.personalDetails.entNationality")} />
              </Item>
            </AntdCol>

            {/* Caste */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.caste_uid?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.caste")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.caste")}
                </Text>
              )}
              <Item
                name="caste_uid"
                initialValue={initialValues?.caste_uid}
                rules={[
                  ...(employeeFormFields?.caste_uid?.is_require
                    ? validationSchema().caste
                    : [validationSchema().caste[1]]),
                ]}
              >
                <AntdSelect
                  options={castesDropdownData}
                  placeholder={translator("employee.personalDetails.selCaste")}
                  filterOption={(input, option) => {
                    const label = String(option?.label); // Cast to string
                    return label.toLowerCase().includes(input.toLowerCase());
                  }}
                  showSearch
                />
              </Item>
            </AntdCol>
          </AntdRow>

          {/* Col 6: Father's Name, Caste Category */}
          <AntdRow gutter={152} className="px-0.5 mb-0">
            {/* Father's Name */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.father_name?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.fathersName")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.fathersName")}
                </Text>
              )}
              <Item
                name="father_name"
                initialValue={initialValues?.father_name}
                rules={[
                  ...(employeeFormFields?.father_name?.is_require
                    ? validationSchema().father_name
                    : [validationSchema().father_name[1]]),
                ]}
              >
                <AntdInput placeholder={translator("employee.personalDetails.entFathersName")} />
              </Item>
            </AntdCol>

            {/* Caste Category */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.caste_category_uid?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.casteCategory")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.casteCategory")}
                </Text>
              )}
              <Item
                name="caste_category_uid"
                initialValue={initialValues?.caste_category_uid}
                rules={[
                  ...(employeeFormFields?.caste_category_uid?.is_require
                    ? validationSchema().caste_category
                    : [validationSchema().caste_category[1]]),
                ]}
              >
                <AntdSelect
                  options={casteCategoriesDropdownData}
                  placeholder={translator("employee.personalDetails.selCasteCategory")}
                  filterOption={(input, option) => {
                    const label = String(option?.label); // Cast to string
                    return label.toLowerCase().includes(input.toLowerCase());
                  }}
                  showSearch
                />
              </Item>
            </AntdCol>
          </AntdRow>

          {/* Col 7: Mother's Name, Sub - caste */}
          <AntdRow gutter={152} className="px-0.5 mb-0">
            {/* Mother's Name */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.mother_name?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.mothersName")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.mothersName")}
                </Text>
              )}
              <Item
                name="mother_name"
                initialValue={initialValues?.mother_name}
                rules={[
                  ...(employeeFormFields?.mother_name?.is_require
                    ? validationSchema().mother_name
                    : [validationSchema().mother_name[1]]),
                ]}
              >
                <AntdInput placeholder={translator("employee.personalDetails.entMothersName")} />
              </Item>
            </AntdCol>

            {/* Sub-caste */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.sub_caste?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.subCaste")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.subCaste")}
                </Text>
              )}
              <Item
                name="sub_caste"
                initialValue={initialValues?.sub_caste}
                rules={[
                  ...(employeeFormFields?.sub_caste?.is_require
                    ? validationSchema().sub_caste
                    : [validationSchema().sub_caste[1]]),
                ]}
              >
                <AntdInput placeholder={translator("employee.personalDetails.entSubCaste")} />
              </Item>
            </AntdCol>
          </AntdRow>

          {/* Col 8: Spouse Name, Height in (cm) */}
          <AntdRow gutter={152} className="px-0.5 mb-0">
            {/* Spouse's Name */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.spouse_name?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.spousesName")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.spousesName")}
                </Text>
              )}
              <Item
                name="spouse_name"
                initialValue={initialValues?.spouse_name}
                rules={[
                  ...(employeeFormFields?.spouse_name?.is_require
                    ? validationSchema().spouse_name
                    : [validationSchema().spouse_name[1]]),
                ]}
              >
                <AntdInput placeholder={translator("employee.personalDetails.entMothersName")} />
              </Item>
            </AntdCol>

            {/* Height in cm */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.height_in_cm?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.heightInCm")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.heightInCm")}
                </Text>
              )}
              <Item
                name="height_in_cm"
                initialValue={initialValues?.height_in_cm}
                rules={[
                  ...(employeeFormFields?.height_in_cm?.is_require
                    ? validationSchema().height_in_cm
                    : [validationSchema().height_in_cm[1]]),
                  {
                    pattern: numberExp,
                    message: translator("employee.personalDetails.heightInCmValidation"),
                  },
                ]}
              >
                <AntdInput placeholder={translator("employee.personalDetails.entHeightInCm")} />
              </Item>
            </AntdCol>
          </AntdRow>

          {/* Col 9: Marital Status, Handicapped */}
          <AntdRow gutter={152} className="px-0.5 mb-0">
            {/* Marital Status dropdown */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.marital_status_uid?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.maritalStatus")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.maritalStatus")}
                </Text>
              )}
              <Item
                name="marital_status_uid"
                initialValue={initialValues?.marital_status_uid}
                rules={[
                  ...(employeeFormFields?.marital_status_uid?.is_require
                    ? validationSchema().marital_status
                    : [validationSchema().marital_status[1]]),
                ]}
              >
                <AntdSelect
                  options={maritalStatusDropdownData}
                  placeholder={translator("employee.personalDetails.selMaritalStatus")}
                  filterOption={(input, option) => {
                    const label = String(option?.label); // Cast to string
                    return label.toLowerCase().includes(input.toLowerCase());
                  }}
                  showSearch
                />
              </Item>
            </AntdCol>

            {/* Handicapped */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.handicapped?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.handicapped")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.handicapped")}
                </Text>
              )}
              <Item
                name="handicapped"
                initialValue={initialValues?.handicapped}
                rules={[
                  ...(employeeFormFields?.handicapped?.is_require
                    ? validationSchema().handicapped
                    : [validationSchema().handicapped[1]]),
                ]}
              >
                <AntdSelect
                  options={handicappedDropdownData()}
                  placeholder={translator("employee.personalDetails.entHandicapped")}
                />
              </Item>
            </AntdCol>
          </AntdRow>

          <AntdRow gutter={152} className="px-0.5 mb-0">
            {/* Anniversary Date */}
            <AntdCol span={12} className="mb-0">
              {employeeFormFields?.anniversary_date?.is_require ? (
                <CustomAsteriskMark value={translator("employee.personalDetails.anniversaryDate")} />
              ) : (
                <Text className="fs-3 form-label-text d-block mb-0.25">
                  {translator("employee.personalDetails.anniversaryDate")}
                </Text>
              )}
              <Item
                name="anniversary_date"
                initialValue={initialValues?.anniversary_date}
                rules={[validationSchema().anniversary_date[1]]}
              >
                <AntdDatePicker
                  className="wp100"
                  format={DATE_FORMAT}
                  disabledDate={(current) => current && current > dayjs().endOf("day")}
                />
              </Item>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
      </AntdFlex>
    </AntdForm>
  );
};

export default EmployeePersonalDetailsModalBody;
