import React, { useEffect, useMemo, useState } from "react";
import { useFormik } from "formik";

import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { skipToken } from "@reduxjs/toolkit/query";

import DepartmentModalBody from "@/features/Settings/Departments/components/DepartmentModalBody";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import departmentsApi, {
  useCloseDepartmentMutation,
  useDeleteDepartmentMutation,
  useFetchCommencementYearQuery,
  useFetchDepartmentDetailsQuery,
  useFetchEduLevelFacultyCommYearQuery,
  useUpdateDepartmentMutation,
} from "@/features/Settings/Departments/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";

import { CLOSE_PROGRAM, CLOSED_DEPARMENTS, DELETE, EDIT, UNIVERSITY } from "@/features/Settings/constants";
import {
  editValidationSchema,
  handleActionList,
  mapEduLevels,
  mapFaculty,
} from "@/features/Settings/Departments/utils";

import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import {
  IDepartment,
  IDepartmentAttributes,
  IEducationalUnitOption,
  IFaculty,
  IHandleEditApiResponse,
} from "@/features/Settings/Departments/department2";
import { getCalendarYearOptions } from "../../Campuses/utils";

interface IActionPopoverContainer {
  item: IDepartment;
}

const getCodeFromUID = (data: IEducationalUnitOption[], uid: string) => {
  if (data?.length && uid) {
    return (data.find((ele) => ele.value === uid) || {}).code;
  }
  return "";
};

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const dispatch = useAppDispatch();
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);
  const orgType = attributes.organisation_type;

  // Maintaining list of actions to show in popover
  const [actionList, setActionList] = useState<IAction[]>([]);

  // Maintaining the selected action name
  const [selectedAction, setSelectedAction] = useState<string | undefined>(undefined);

  const isDeleteAction = selectedAction === DELETE;

  const [eduLevelData, seteduLevelData] = useState<Array<{ value: string; label: string }>>([]);
  const [educationalUnitData, setEducationalUnitData] = useState<Array<{ value: string; label: string }>>([]);
  const [facultyData, setFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [subFacultyData, setSubFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [selectedClubbedVal, setSelectedClubbedVal] = useState("");
  const [eduLevel, setEduLevel] = useState("");
  const [eduUnitUid, setEduUnitUid] = useState("");
  const [isOptionTypeUniversity, setIsOptionTypeUniversity] = useState(false);

  // Update admin mutation
  const [updateDepartmentMutation] = useUpdateDepartmentMutation();

  // to delete Department
  const [deleteDepartment] = useDeleteDepartmentMutation();

  //clsoe Department
  const [closeDepartmentMutation] = useCloseDepartmentMutation();

  // query to load commencement data
  const { data: commencementYearDetails } = useFetchCommencementYearQuery(
    eduLevel || eduUnitUid
      ? {
          uid: orgType !== UNIVERSITY ? `edu_level=${eduLevel}` : `edu_unit_uid=${eduUnitUid}`,
        }
      : skipToken,
  );

  const commencementYear = useMemo(() => {
    if (commencementYearDetails) {
      return commencementYearDetails?.data?.commencement_year?.map((ele) => ({ label: ele, value: ele }));
    }
    return [];
  }, [commencementYearDetails]);

  //Edit Modal state and toggler function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  //Query to fetch selected admin data
  const {
    data: departmentData,
    isSuccess: isDepartDataSucess,
    refetch,
  } = useFetchDepartmentDetailsQuery(
    isModalOpen
      ? {
          uid: item.attributes.uid,
        }
      : skipToken,
  );

  const { data: dropdownData, isSuccess: isDropdownDataSucess } = useFetchEduLevelFacultyCommYearQuery();

  //Action Popover state and toggler function
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  useEffect(() => {
    if (isOpen) {
      handleActionList(
        setActionList,
        item.attributes.has_employee,
        item.attributes.has_program,
        item?.attributes?.type,
        item?.attributes?.status,
        item?.attributes?.is_seeded,
      );
    }
  }, [isOpen]);

  // this use effect we are using for loading dropdown data.
  useEffect(() => {
    if (isDropdownDataSucess) {
      seteduLevelData(mapEduLevels(dropdownData));
      setFacultyData(mapFaculty(dropdownData));
      // setEducationalUnitData(dropdownData?.data?.educational_unit_list);
      setEducationalUnitData(dropdownData?.data?.educational_unit_list ?? []);
    }
    if (isDepartDataSucess) {
      // This is to load subfaculty data
      handleFacultyChange(departmentData?.data?.attributes?.faculty_of_study_uid);
      handleEduLevelChange(departmentData?.data?.attributes?.edu_levels[0]);
    }
  }, [dropdownData, departmentData]);

  // OJ change of
  const handleEduLevelChange = (selectedEduLevelValue: string) => {
    setEduLevel(selectedEduLevelValue);
    const validValues = ["b_ug", "c_pg", "d_phd"];
    validValues?.includes(selectedEduLevelValue) ? setSelectedClubbedVal("UG/PG/PHD") : setSelectedClubbedVal("");
    if (orgType !== UNIVERSITY) {
      formik.setFieldValue("commencement_year", "");
    }
  };

  // onchange of Faculty, chaging subfaculty
  const handleFacultyChange = (selectedFacultyValue: string) => {
    const selectedLevel = dropdownData?.data?.faculty?.find((level: IFaculty) => level.value === selectedFacultyValue);
    formik.setFieldValue("subfaculty_of_study", []);
    if (selectedLevel) {
      setSubFacultyData(selectedLevel.sub_faculty || []);
    }
  };

  const handleOnEditDepartment = async (values: IDepartmentAttributes) => {
    const uid = item.attributes.uid;
    const code = values.showPrefix ? values.deptCodePreFix + values.departmentCode : values.departmentCode;

    const payload = {
      department: {
        name: values.name,
        code: code,
        edu_unit_uid: values.eduUnit,
        faculty_of_study_uid: values.faculty_of_study,
        subfaculty_of_study: values.subfaculty_of_study,
        edu_levels: values.edu_levels,
        commencement_year: values.commencement_year,
        type: item?.attributes?.type,
        status: item?.attributes?.status,
        run_programs_under_department: values.run_programs_under_department,
        is_this_first_year_ug_department: values.is_this_first_year_ug_department,
        is_code_prefixed_with_edu_unit: values.showPrefix,
      },
    };
    const response: IHandleEditApiResponse = await updateDepartmentMutation({ uid: uid, payload: payload });

    const { data } = response;

    if (data?.success) {
      toggleModal();
      formik.resetForm();
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
      dispatch(departmentsApi.util.invalidateTags(["departmentList", "deparmentDropdownList"]));
    }
    refetch();
  };

  const handleOnDelete = async () => {
    const response: IHandleEditApiResponse = await deleteDepartment(item.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
      dispatch(departmentsApi.util.invalidateTags(["departmentList", "deparmentDropdownList"]));
    }
  };

  const handleOnCloseDepartment = async (values: IDepartmentAttributes) => {
    const uid = item.attributes.uid;
    const payload = {
      department: {
        closure_year: values.closureYear,
        status: CLOSED_DEPARMENTS,
      },
    };

    const response: IHandleEditApiResponse = await closeDepartmentMutation({ uid: uid, payload: payload });
    const { data } = response;
    data?.success && toggleModal();
    data?.success && formik.resetForm();
  };

  const handleOnSubmit = (values: IDepartmentAttributes) => {
    switch (selectedAction) {
      case EDIT:
        return handleOnEditDepartment(values);
      case DELETE:
        return handleOnDelete();
      case CLOSE_PROGRAM:
        return handleOnCloseDepartment(values);
      default:
        break;
    }
  };

  const editModalInitialValues: IDepartmentAttributes = useMemo(() => {
    setEduUnitUid(departmentData?.data?.attributes?.edu_unit_uid);
    setEduLevel(departmentData?.data?.attributes?.edu_levels);
    if (departmentData?.data?.attributes?.is_seeded) {
      setIsOptionTypeUniversity(true);
    }
    return {
      name: departmentData?.data?.attributes?.name,
      eduUnit: departmentData?.data?.attributes?.edu_unit_uid,
      edu_levels: departmentData?.data?.attributes?.edu_levels,
      faculty_of_study: departmentData?.data?.attributes?.faculty_of_study_uid,
      subfaculty_of_study: departmentData?.data?.attributes?.subfaculty_of_study,
      commencement_year: departmentData?.data?.attributes?.commencement_year,
      closureYear: departmentData?.data?.attributes?.closure_year,
      deptCodePreFix:
        attributes.organisation_type == orgType
          ? getCodeFromUID(educationalUnitData, departmentData?.data?.attributes?.edu_unit_uid)
          : "",
      departmentCode: departmentData?.data?.attributes?.department_code_suffix,
      run_programs_under_department: departmentData?.data?.attributes?.run_programs_under_department,
      is_this_first_year_ug_department: departmentData?.data?.attributes?.is_this_first_year_ug_department,
      showPrefix: departmentData?.data?.attributes?.is_code_prefixed_with_edu_unit,
    };
  }, [departmentData]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: editModalInitialValues,
    validationSchema: editValidationSchema(
      selectedAction,
      item?.attributes?.type,
      departmentData?.data?.attributes?.is_seeded,
      attributes.organisation_type,
    ),
    onSubmit: (values: IDepartmentAttributes) => handleOnSubmit(values),
  });

  // This is for changing preFix and  Clearing it.I
  const onEduUnitChanged = (option: IEducationalUnitOption) => {
    setEduUnitUid(option?.value);
    if (orgType === UNIVERSITY) {
      formik.setFieldValue("commencement_year", "");
    }
    if (option?.type === "university") {
      formik.setFieldValue("deptCodePreFix", "");
      setIsOptionTypeUniversity(true);
    } else {
      setIsOptionTypeUniversity(false);
      formik.setFieldValue("deptCodePreFix", option?.code);
    }
  };

  const closureYearDropdownValues = useMemo(() => {
    const commencementYear = departmentData?.data?.attributes?.commencement_year;
    const closure_year = departmentData?.data?.attributes?.closure_year_should_be;
    if (closure_year) {
      return getCalendarYearOptions(closure_year);
    } else {
      return getCalendarYearOptions(commencementYear);
    }
  }, [departmentData]);

  const handleShowPrefix = (e: boolean) => {
    formik.setFieldValue("showPrefix", e);
  };

  const handleRunProgram = (e: string) => {
    formik.setFieldValue("run_programs_under_department", e);
  };

  const handleFirstYearUGDepartmentChanged = (e: string) => {
    if (e) {
      const UGObject = eduLevelData.find((ele) => ele.label === "UG");
      formik.setFieldValue("eduLevel", (UGObject?.value || "") as string);
      formik.setFieldValue("faculty_of_study", "");
      formik.setFieldValue("subfaculty_of_study", []);
      handleEduLevelChange((UGObject?.value || "") as string);
    }
    formik.setFieldValue("is_this_first_year_ug_department", e);
  };

  return (
    <CustomActionPopoverComponent
      formik={formik}
      actionListArray={actionList}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      isPrimaryButtonDisabled={!isDeleteAction && !(formik.isValid && formik.dirty)}
      toggleModal={toggleModal}
      className={`rs-org-modal ${!isDeleteAction ? " rs-org-modal-md" : " rs-org-modal-sm"}`}
    >
      <DepartmentModalBody
        formik={formik}
        item={item}
        departmentData={departmentData}
        selectedAction={selectedAction}
        eduLevelData={eduLevelData}
        commencementYearData={commencementYear}
        educationalUnitData={educationalUnitData}
        facultyData={facultyData}
        subFacultyData={subFacultyData}
        handleFacultyChange={handleFacultyChange}
        handleEduLevelChange={handleEduLevelChange}
        organisationType={attributes.organisation_type}
        onEduUnitChanged={onEduUnitChanged}
        selectedClubbedVal={selectedClubbedVal}
        closureYearDropdownValues={closureYearDropdownValues}
        handleShowPrefix={handleShowPrefix}
        handleRunProgram={handleRunProgram}
        handleFirstYearUGDepartmentChanged={handleFirstYearUGDepartmentChanged}
        isOptionTypeUniversity={isOptionTypeUniversity}
      />
    </CustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
