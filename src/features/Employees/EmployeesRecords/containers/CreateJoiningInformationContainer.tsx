import React, { ChangeEvent, useEffect, useState } from "react";

import JoiningInformationCreateModalBody from "@/features/Employees/EmployeesRecords/components/CreateJoiningInformationModalBody";

import { AntdForm, AntdFormProps } from "@/core/AntdWrappers";
import { useCreateOrgSettingMutation } from "@/features/Employees/EmployeesRecords/api";

import {
  ICreateJoiningInformationContainer,
  IDropdownValues,
  IEducationalDropdownValues,
  IEmployeeNumberPreference,
  INumberPreferenceMutationResponse,
} from "@/features/Employees/EmployeesRecords/employeeRecord";
import { AUTO, MANUAL, NON_ACADEMIC, NON_TEACHING } from "@/features/Employees/EmployeesRecords/constants";

const CreateJoiningInformationContainer: React.FC<ICreateJoiningInformationContainer> = ({
  orgType,
  employeeDropdownList,
  form,
  handleOnSubmit,
  handleSelectedStep,
  employeesFormFields,
}) => {
  //employee number preference form instance
  const [numberPreferenceForm] = AntdForm.useForm();

  // state to manage toggle number preference form
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const toggleCreateModal = () => setIsCreateModalOpen(!isCreateModalOpen);

  // state to manage radio button
  const [radioValue, setRadioValue] = useState<string>(MANUAL);
  const handleRadioChange = (e: ChangeEvent<HTMLInputElement>) => setRadioValue(e.target.value);

  // Mutation to create new employee
  const [createOrgSettingMutation] = useCreateOrgSettingMutation();

  // set employee number
  {
    employeeDropdownList?.employee_number_logic?.auto_generate &&
      form.setFieldsValue({
        employee_number: employeeDropdownList?.employee_number_logic?.employee_number,
      });
  }

  //On click of Employee Number Preference setting  button
  const handleOnNumberPreferenceSubmit: AntdFormProps<IEmployeeNumberPreference>["onFinish"] = async (values) => {
    numberPreferenceForm.validateFields();
    const response: INumberPreferenceMutationResponse = await createOrgSettingMutation({
      org_settings: {
        emp_no_logic: {
          prefix: values.prefix,
          next_number: values.next_number,
          auto_generate: radioValue == AUTO,
        },
      },
    });
    const { data } = response;
    if (data?.success) {
      toggleCreateModal();
    }
  };

  // list all the departments based on the selected educational unit
  const [departments, setDepartments] = useState<IDropdownValues[] | undefined>([]);

  // Handler for educational unit change
  const handleEducationalUnitChange = (value: string) => {
    const selectedUnit = employeeDropdownList?.educational_unit_list?.find(
      (unit: IDropdownValues) => unit.value === value,
    );
    setDepartments(selectedUnit ? selectedUnit.list_of_departments : []);

    // Reset the department field
    form.resetFields(["department_uid"]);
  };

  useEffect(() => {
    const selectedUnit = employeeDropdownList?.educational_unit_list?.find(
      (unit: IDropdownValues) => unit.value === form.getFieldValue("edu_unit_uid"),
    );
    setDepartments(selectedUnit ? selectedUnit.list_of_departments : []);
  }, [form.getFieldValue("edu_unit_uid")]);

  // if selected department type is non-academic then in employee type show only non-teaching
  const [selectedDepartmentType, setSelectedDepartmentType] = useState("");

  // Handler for department selection
  const handleDepartmentChange = (value: string) => {
    const selectedDepartment = employeeDropdownList?.educational_unit_list
      ?.flatMap((eduUnit: IEducationalDropdownValues) => eduUnit.list_of_departments)
      ?.find((department: IDropdownValues | undefined) => department?.value === value);

    setSelectedDepartmentType(selectedDepartment?.type || "");

    // Reset the employee type
    form.resetFields(["employee_type"]);
  };

  // Filter employee types based on department type
  const filteredEmployeeTypes = employeeDropdownList?.employee_types.filter((type: IDropdownValues) =>
    selectedDepartmentType === NON_ACADEMIC ? type.value === NON_TEACHING : true,
  );

  //Designation
  const [selectedDesignation, setSelectedDesignation] = useState<IDropdownValues | undefined>();

  // Handler for designation selection
  const handleDesignationChange = (value: string) => {
    const selected = employeeDropdownList?.designation_list?.find(
      (designation: IDropdownValues) => designation.value === value,
    );
    setSelectedDesignation(selected);
  };

  // Filter designations where is_seeded is false
  const nonSeededDesignations = employeeDropdownList?.designation_list.filter(
    (designation: IDropdownValues) => !designation.is_seeded,
  );

  return (
    <JoiningInformationCreateModalBody
      orgType={orgType}
      employeeDropdownList={employeeDropdownList}
      form={form}
      handleOnSubmit={handleOnSubmit}
      handleSelectedStep={handleSelectedStep}
      employeesFormFields={employeesFormFields}
      handleOnNumberPreferenceSubmit={handleOnNumberPreferenceSubmit}
      selectedDesignation={selectedDesignation}
      handleDesignationChange={handleDesignationChange}
      nonSeededDesignations={nonSeededDesignations}
      departments={departments}
      handleDepartmentChange={handleDepartmentChange}
      filteredEmployeeTypes={filteredEmployeeTypes}
      handleEducationalUnitChange={handleEducationalUnitChange}
      handleRadioChange={handleRadioChange}
      isCreateModalOpen={isCreateModalOpen}
      toggleCreateModal={toggleCreateModal}
      radioValue={radioValue}
      numberPreferenceForm={numberPreferenceForm}
    />
  );
};

export default CreateJoiningInformationContainer;
