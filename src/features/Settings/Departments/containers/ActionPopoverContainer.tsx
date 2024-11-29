import React, { useEffect, useMemo, useState } from "react";
import { useFormik } from "formik";

import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { skipToken } from "@reduxjs/toolkit/query";

import DepartmentModalBody from "@/features/Settings/Departments/components/DepartmentModalBody";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import {
  useCloseDepartmentMutation,
  useDeleteDepartmentMutation,
  useFetchDepartmentDetailsQuery,
  useFetchEduLevelFacultyCommYearQuery,
  useUpdateDepartmentMutation,
} from "@/features/Settings/Departments/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";

import { CLOSE_PROGRAM, CLOSED_DEPARMENTS, DELETE, EDIT } from "@/features/Settings/constants";
import {
  editValidationSchema,
  handleActionList,
  mapEduLevels,
  mapFaculty,
  orgType,
} from "@/features/Settings/Departments/utils";

import { IAction } from "@/shared/CustomActionPopover/customActionPopover";
import {
  IDepartment,
  IDepartmentAttributes,
  IEducationalUnitOption,
  IEduLevel,
  IFaculty,
  IHandleEditApiResponse,
} from "@/features/Settings/Departments/department";
import { getCalendarYearOptions } from "../../Campuses/utils";

interface IActionPopoverContainer {
  item: IDepartment;
}

const ActionPopoverContainer: React.FC<IActionPopoverContainer> = ({ item }) => {
  const dispatch = useAppDispatch();
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  // Maintaining list of actions to show in popover
  const [actionList, setActionList] = useState<IAction[]>([]);

  // Maintaining the selected action name
  const [selectedAction, setSelectedAction] = useState<string | undefined>(undefined);

  const isDeleteAction = selectedAction === DELETE;

  const [commencementYearData, setcommencementYearData] = useState<Array<{ value: string; label: string }>>([]);
  const [eduLevelData, seteduLevelData] = useState<Array<{ value: string; label: string }>>([]);
  const [educationalUnitData, setEducationalUnitData] = useState<Array<{ value: string; label: string }>>([]);
  const [facultyData, setFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [subFacultyData, setSubFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [selectedClubbedVal, setSelectedClubbedVal] = useState("");

  // Update admin mutation
  const [updateDepartmentMutation] = useUpdateDepartmentMutation();

  // to delete Department
  const [deleteDepartment] = useDeleteDepartmentMutation();

  //clsoe Department
  const [closeDepartmentMutation] = useCloseDepartmentMutation();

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
    const validValues = ["b_ug", "c_pg", "d_phd"];
    validValues?.includes(selectedEduLevelValue) ? setSelectedClubbedVal("UG/PG/PHD") : setSelectedClubbedVal("");

    const selectedLevel = dropdownData?.data?.edu_level?.find(
      (level: IEduLevel) => level.value === selectedEduLevelValue,
    );
    if (selectedLevel) {
      setcommencementYearData(selectedLevel.commencement_years || []);
    }
  };

  // onchange of Faculty, chaging subfaculty
  const handleFacultyChange = (selectedFacultyValue: string) => {
    const selectedLevel = dropdownData?.data?.faculty?.find((level: IFaculty) => level.value === selectedFacultyValue);
    if (selectedLevel) {
      setSubFacultyData(selectedLevel.sub_faculty || []);
    }
  };

  const handleOnEditDepartment = async (values: IDepartmentAttributes) => {
    const uid = item.attributes.uid;
    const payload = {
      department: {
        name: values.name,
        code: values.deptCodePreFix + values.code,
        edu_unit_uid: values.eduUnit,
        faculty_of_study_uid: values.faculty_of_study,
        subfaculty_of_study: values.subfaculty_of_study,
        edu_levels: values.edu_levels,
        commencement_year: values.commencement_year,
        type: item?.attributes?.type,
        status: item?.attributes?.status,
      },
    };

    const response: IHandleEditApiResponse = await updateDepartmentMutation({ uid: uid, payload: payload });

    const { data } = response;

    if (data?.success) {
      toggleModal();
      formik.resetForm();
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
    }
    refetch();
  };

  const handleOnDelete = async () => {
    const response: IHandleEditApiResponse = await deleteDepartment(item.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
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

  const editModalInitialValues = {
    eduUnit: departmentData?.data?.attributes?.edu_unit_uid,
    name: departmentData?.data?.attributes?.name,
    code:
      attributes.organisation_type == orgType.UNIVERSITY
        ? departmentData?.data?.attributes?.code.substring(2, 4)
        : departmentData?.data?.attributes?.code.substring(0, 2),
    edu_levels: departmentData?.data?.attributes?.edu_levels,
    faculty_of_study: departmentData?.data?.attributes?.faculty_of_study_uid,
    subfaculty_of_study: departmentData?.data?.attributes?.subfaculty_of_study,
    commencement_year: departmentData?.data?.attributes?.commencement_year,
    closureYear: "2012-13",
    deptCodePreFix:
      attributes.organisation_type == orgType.UNIVERSITY ? departmentData?.data?.attributes?.code.substring(0, 2) : "",
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: editModalInitialValues,
    validationSchema: editValidationSchema(
      selectedAction,
      item?.attributes?.type,
      departmentData?.data?.attributes?.is_seeded,
      attributes.organisation_type,
    ),
    onSubmit: (values) => handleOnSubmit(values),
  });

  // This is for changing preFix and  Clearing it.I
  const onEduUnitChanged = (option: IEducationalUnitOption) => {
    if (option?.type === "university") {
      formik.setFieldValue("deptCodePreFix", "");
    } else {
      formik.setFieldValue("deptCodePreFix", option?.code);
    }
  };
  console.log(departmentData);

  const closureYearDropdownValues = useMemo(() => {
    const commencementYear = departmentData?.data?.attributes?.commencement_year;
    const closure_year = departmentData?.data?.attributes?.closure_year_should_be;
    if (closure_year) {
      return getCalendarYearOptions(closure_year);
    } else {
      return getCalendarYearOptions(commencementYear);
    }
  }, [departmentData]);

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
        commencementYearData={commencementYearData}
        educationalUnitData={educationalUnitData}
        facultyData={facultyData}
        subFacultyData={subFacultyData}
        handleFacultyChange={handleFacultyChange}
        handleEduLevelChange={handleEduLevelChange}
        organisationType={attributes.organisation_type}
        onEduUnitChanged={onEduUnitChanged}
        selectedClubbedVal={selectedClubbedVal}
        closureYearDropdownValues={closureYearDropdownValues}
      />
    </CustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
