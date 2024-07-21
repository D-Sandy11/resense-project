import React, { useEffect, useState } from "react";
import { useFormik } from "formik";

import DepartmentComponent from "@/features/Settings/Departments/components";

import {
  useCreateNewDepartmentMutation,
  useFetchDepartmentsQuery,
  useFetchEduLevelFacultyCommYearQuery,
  useFetchSubFacultyListQuery,
} from "@/features/Settings/Departments/api";

import {
  createAcademicInitialValues,
  createAcademicValidationSchema,
  createNonAcademicInitialValues,
  createNonAcademicValidationSchema,
  mapEduLevels,
  mapFaculty,
} from "@/features/Settings/Departments/utils";
import { ACADEMIC, ACTIVE, CLOSED_DEPARMENTS } from "@/features/Settings/constants";
import { mapValuesWithLabels } from "@/utils/mapKeyWithLabels";

import { ICreateDepartmentValues, IDepartment, IEduLevel, IFaculty } from "@/features/Settings/Departments/department";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

const Departments: React.FC = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [activeView, setActiveView] = useState(ACADEMIC);
  const [isCreateAcademicModalOpen, setIsCreateAcademicModalOpen] = useState(false);

  const [activeDepatList, setActiveDepatList] = useState<IDepartment[]>([]);
  const [closedDepatList, setClosedDepatList] = useState<IDepartment[]>([]);
  const [nonAcademicDeptList, setNonAcademicDeptList] = useState<IDepartment[]>([]);

  const [commencementYearData, setcommencementYearData] = useState<Array<{ value: string; label: string }>>([]);
  const [eduLevelData, seteduLevelData] = useState<Array<{ value: string; label: string }>>([]);
  const [educationalUnitData, setEducationalUnitData] = useState<Array<{ value: string; label: string }>>([]);
  const [facultyData, setFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [subFacultyData, setSubFacultyData] = useState<Array<{ value: string; label: string }>>([]);
  const [selectedClubbedVal, setSelectedClubbedVal] = useState("");

  const toggleCreateAcademicModal = () => setIsCreateAcademicModalOpen(!isCreateAcademicModalOpen);

  // Mutation to create new admin
  const [createDepartmentsMutation] = useCreateNewDepartmentMutation();

  // Query to load Dropdowns data
  const { data: dropdownData, isSuccess: isDropdownDataSucess } = useFetchEduLevelFacultyCommYearQuery();

  // Query to fetch Department list
  const { data: departmentData, isSuccess: isDepartmentDataSucess } = useFetchDepartmentsQuery();

  const { data: listData } = useFetchSubFacultyListQuery({ value: ["sub_faculties", "edu_levels"] });

  const subFacultyOptions = listData?.data?.sub_faculties;
  const facultyOptions = listData?.data?.edu_levels;

  useEffect(() => {
    if (isDepartmentDataSucess) {
      const closedAcademicDepartments: IDepartment[] = [];
      const activeAcademicDepartments: IDepartment[] = [];
      const nonAcademicDepartments: IDepartment[] = [];

      const updatedDepartments = Array.isArray(departmentData?.data)
        ? departmentData.data.map((department: IDepartment) => {
            const { subfaculty_of_study, edu_levels } = department.attributes;
            const updatedAttributes = {
              ...department.attributes,
              subfaculty_of_study: mapValuesWithLabels(subfaculty_of_study, subFacultyOptions),
              edu_levels: mapValuesWithLabels(edu_levels, facultyOptions),
            };

            return {
              ...department,
              attributes: updatedAttributes,
            };
          })
        : [];

      updatedDepartments.forEach((department: IDepartment) => {
        const { type, status } = department.attributes;

        if (type === ACADEMIC) {
          if (status === CLOSED_DEPARMENTS) {
            closedAcademicDepartments.push(department);
          } else if (status === ACTIVE) {
            activeAcademicDepartments.push(department);
          }
        } else {
          nonAcademicDepartments.push(department);
        }
      });

      setActiveDepatList(activeAcademicDepartments);
      setClosedDepatList(closedAcademicDepartments);
      setNonAcademicDeptList(nonAcademicDepartments);
    }
  }, [departmentData, isDepartmentDataSucess]);

  useEffect(() => {
    if (isDropdownDataSucess) {
      seteduLevelData(mapEduLevels(dropdownData));
      setFacultyData(mapFaculty(dropdownData));
      setEducationalUnitData([
        { value: attributes.org_uid, label: attributes.organisation_name },
        ...(dropdownData?.data?.educational_unit_list ?? []),
      ]);
    }
  }, [dropdownData, isDropdownDataSucess, attributes]);

  const handleEduLevelChange = (selectedEduLevelValue: string) => {
    // Checked with conststants
    selectedEduLevelValue == ("b_ug" || "c_pg" || "d_phd")
      ? setSelectedClubbedVal("UG/PG/PHD")
      : setSelectedClubbedVal("");
    const selectedLevel = dropdownData?.data?.edu_level?.find(
      (level: IEduLevel) => level.value === selectedEduLevelValue,
    );
    if (selectedLevel) {
      setcommencementYearData(selectedLevel.commencement_years || []);
    }
  };

  const handleFacultyChange = (selectedFacultyValue: string) => {
    const selectedLevel = dropdownData?.data?.faculty?.find((level: IFaculty) => level.value === selectedFacultyValue);
    if (selectedLevel) {
      setSubFacultyData(selectedLevel.sub_faculty || []);
    }
  };

  // formik configs
  const formik = useFormik({
    initialValues: activeView === ACADEMIC ? createAcademicInitialValues : createNonAcademicInitialValues,
    validationSchema:
      activeView === ACADEMIC
        ? createAcademicValidationSchema(attributes.organisation_type)
        : createNonAcademicValidationSchema(attributes.organisation_type),
    onSubmit: (values, { setSubmitting }) => {
      handleOnCreateDepartment(values);
      setSubmitting(false);
    },
  });

  const handleOnCancel = () => {
    toggleCreateAcademicModal();
    formik.resetForm();
  };

  const handleOnCreateDepartment = async (values: ICreateDepartmentValues) => {
    const response = await createDepartmentsMutation({
      department: {
        name: values.departmentName,
        // this condition is for if select university is selected for Educational unit
        code:
          values.eduUnit == attributes.org_uid ? values.departmentCode : values.deptCodePreFix + values.departmentCode,
        edu_unit_uid: values.eduUnit == attributes.org_uid ? "" : values.eduUnit,
        faculty_of_study_uid: values.facultyOfStudy,
        subfaculty_of_study: values.subFacultyOfStudy,
        edu_levels: [values.eduLevel ?? ""],
        commencement_year: values.commencementYear,
        type: activeView,
        status: ACTIVE,
      },
    });

    if (response?.data?.success) {
      toggleCreateAcademicModal();
      formik.resetForm();
    }
  };

  // This is for changing preFix and  Clearing it.I
  const onEduUnitChanged = (value: string, option: React.ReactNode) => {
    if (value !== attributes.org_uid) {
      formik.setFieldValue("deptCodePreFix", option?.toString().substring(0, 2));
    } else {
      formik.setFieldValue("deptCodePreFix", "");
    }
  };

  return (
    <>
      {activeDepatList && closedDepatList && nonAcademicDeptList && (
        <DepartmentComponent
          toggleCreateAcademicDept={toggleCreateAcademicModal}
          isCreateAcademicModalOpen={isCreateAcademicModalOpen}
          handleOnCancel={handleOnCancel}
          isLoading={false}
          formik={formik}
          activeDepatList={activeDepatList}
          closedDepatList={closedDepatList}
          nonAcademicDeptList={nonAcademicDeptList}
          eduLevelData={eduLevelData}
          commencementYearData={commencementYearData}
          educationalUnitData={educationalUnitData}
          facultyData={facultyData}
          subFacultyData={subFacultyData}
          handleFacultyChange={handleFacultyChange}
          handleEduLevelChange={handleEduLevelChange}
          activeView={activeView}
          setActiveView={setActiveView}
          organisationType={attributes.organisation_type}
          onEduUnitChanged={onEduUnitChanged}
          selectedClubbedVal={selectedClubbedVal}
        />
      )}
    </>
  );
};

export default Departments;
