import { useEffect, useState } from "react";
import { useFormik } from "formik";

import { skipToken } from "@reduxjs/toolkit/query";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import DepartmentComponent from "@/features/VisionAndMission/DepartmentLevel/components/index";

import {
  useAcademicListQuery,
  useAddDepartmentMutation,
  useDownloadReportQuery,
  useEducationaUnitListQuery,
  useListDepartmentQuery,
} from "@/features/VisionAndMission/DepartmentLevel/api";

import {
  createInitialValues,
  createValidationSchema,
  downloadInitalValues,
  downloadValidationSchema,
} from "@/features/VisionAndMission/DepartmentLevel/utils";

import { API_URL } from "@/utils/constants/apiConstants";
import { DOWNLOAD } from "@/features/VisionAndMission/contants";
import {
  IDepartmentListProps,
  IDownloadRequest,
  IEducationalProps,
  ISelctListProps,
  IVisionAndMissionData,
  IVisionAndMissionRequest,
} from "@/features/VisionAndMission/DepartmentLevel/department";

const Department = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);
  const [components, setComponents] = useState([{ label: "1", description: "" }]);

  const { data: educationaListData } = useEducationaUnitListQuery();
  const [selectedEducationalist, setSelectedEducationalist] = useState<string>("");
  const [selectedEducationalistLabel, setSelectedEducationalistLabel] = useState<string>("");

  const [selectedDepartmentLabel, setSelectedDepartmentLabel] = useState<string>("");
  const [selectedDepartmentValue, setSelectedDepartmentValue] = useState<string>("");
  const [selectedAction, setSelectedAction] = useState("");
  const [concatenatedYears, setConcatenatedYears] = useState<{ value: string; label: string; uid: string }[]>([]);

  const [toYearList, setToYearList] = useState<ISelctListProps[]>([]);

  const { data: fetchUniversityData } = useListDepartmentQuery(
    selectedEducationalist && selectedDepartmentValue
      ? { edu_unit_uid: selectedEducationalist, dept_uid: selectedDepartmentValue }
      : selectedEducationalist === attributes.org_uid
        ? {}
        : selectedEducationalist
          ? { edu_unit_uid: selectedEducationalist }
          : skipToken,
  );

  const { data: academicYearData } = useAcademicListQuery(
    isModalOpen
      ? selectedEducationalist && selectedDepartmentValue
        ? { edu_unit_uid: selectedEducationalist, dept_uid: selectedDepartmentValue }
        : selectedEducationalist !== attributes.org_uid
          ? { edu_unit_uid: selectedEducationalist }
          : {}
      : skipToken,
  );

  useEffect(() => {
    if (educationaListData?.edu_unit_list && educationaListData.edu_unit_list.length > 0) {
      setSelectedEducationalist(educationaListData.edu_unit_list[0].value);
      setSelectedEducationalistLabel(educationaListData.edu_unit_list[0].label);
    }
  }, [educationaListData]);

  useEffect(() => {
    if (selectedEducationalist) {
      fetchUniversityData;
    }
  }, [selectedEducationalist]);

  const [addUniveristyMuatation] = useAddDepartmentMutation();
  const [departments, setDepartments] = useState<IDepartmentListProps[]>([]);
  const [shouldFetch, setShouldFetch] = useState(false);

  const [downloadParams, setDownloadParams] = useState<IDownloadRequest>({
    edu_unit_uid: "",
    dept_uid: "",
    vision_and_mission_uids: [""],
  });

  const { data: downloadReportData } = useDownloadReportQuery(
    shouldFetch ? downloadParams || { edu_unit_uid: "", dept_uid: "", vision_and_mission: [] } : skipToken,
  );

  const handleEduUnitChange = (value: string, option: IEducationalProps) => {
    handleEducationalistChange(value, option);
    const selectedUnit = educationaListData?.edu_unit_list.find((unit) => unit.value === value);
    setDepartments(selectedUnit ? selectedUnit?.departments : []);
    handleDepartmentChange("", { value: "", label: "", type: "" });
  };

  const handleDepartmentChange = (value: string, option: IDepartmentListProps) => {
    formik.setFieldValue("department", value);
    setSelectedDepartmentLabel(option.label);
    setSelectedDepartmentValue(value);
  };

  const handleEducationalistChange = async (value: string, option: ISelctListProps) => {
    formik.setFieldValue("educationalist", value);
    setSelectedEducationalist(value);
    setSelectedEducationalistLabel(option.label);
  };

  const handleOnCreate = async (values: IVisionAndMissionRequest) => {
    const response = await addUniveristyMuatation({
      vision_and_mission: {
        edu_unit_uid: values.edu_unit_uid,
        dept_uid: values.dept_uid,
        from_year: values.from_year,
        to_year: values.to_year,
        vision: values.vision,
        vision_approved_in: values.vision_approved_in,
        mission: values.mission,
        mission_approved_in: values.mission_approved_in,
        mission_components: components,
      },
    });

    const { data } = response;

    if (data?.success) {
      toggleModalOpen();
      formik.resetForm();
      useEffect(() => {
        if (data.success && data.data.attributes.mission_components) {
          setComponents(data.data.attributes.mission_components);
        }
      }, [data]);
    }
  };

  const handleOnDownload = () => {
    const visionAndMissionUids = concatenatedYears
      .filter((year) => formik.values.academicYears.includes(year.value))
      .map((year) => year.uid);

    const downloadParams = {
      edu_unit_uid: selectedEducationalist !== attributes.org_uid ? selectedEducationalist : undefined,
      dept_uid: selectedDepartmentValue !== "" ? selectedDepartmentValue : undefined,
      vision_and_mission_uids: visionAndMissionUids,
    };
    setShouldFetch(true);
    setDownloadParams(downloadParams);

    if (downloadReportData?.success) {
      const fileUrl = `${API_URL}/${downloadReportData.file_path}`;

      const newTab = window.open(fileUrl, "_blank");
      if (newTab) {
        newTab.focus();
      }
    }
  };

  const handleOnSubmit = (values: IVisionAndMissionRequest) => {
    switch (selectedAction) {
      case DOWNLOAD:
        return handleOnDownload();
      default:
        return handleOnCreate(values as IVisionAndMissionRequest);
    }
  };

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  const handleOnCancel = () => {
    toggleModalOpen();
    formik.resetForm();
  };

  const formik = useFormik({
    initialValues: selectedAction === DOWNLOAD ? downloadInitalValues : createInitialValues,
    validationSchema: selectedAction === DOWNLOAD ? downloadValidationSchema : createValidationSchema,
    onSubmit: (values) => handleOnSubmit(values as unknown as IVisionAndMissionRequest),
  });

  useEffect(() => {
    const selectedFromYear = formik.values.from_year;
    const fromYearData = academicYearData?.data?.from_year.find((year) => year.value === selectedFromYear);
    if (fromYearData && fromYearData.to_year) {
      setToYearList(fromYearData.to_year);
    } else {
      setToYearList([]);
    }
  }, [formik.values.from_year, academicYearData?.data?.from_year]);

  const handleAddComponent = () => {
    const newComponent = { label: String(components.length + 1), description: "" };
    setComponents([...components, newComponent]);
    formik.setFieldValue("mission_components", [...components, newComponent]);
  };

  const handleRemoveComponent = (id: string) => {
    const newComponents = components.filter((component) => component.label !== id);

    const updatedComponents = newComponents.map((component, index) => ({
      ...component,
      label: String(index + 1),
    }));

    setComponents(updatedComponents);
    formik.setFieldValue("mission_components", updatedComponents);
  };

  const handleComponentChange = (id: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const newComponents = components.map((component) =>
      component.label === id ? { ...component, description: event.target.value } : component,
    );
    setComponents(newComponents);
    formik.setFieldValue("mission_components", newComponents);
  };

  const handleDownloadReport = () => {
    setSelectedAction(DOWNLOAD);
    toggleModalOpen();
  };

  const handleCreateModal = () => {
    setSelectedAction("");
    toggleModalOpen();
  };

  useEffect(() => {
    const years = fetchUniversityData?.data.map((item: IVisionAndMissionData) => ({
      value: `${item.attributes.from_year} to ${item.attributes.to_year}`,
      label: `${item.attributes.from_year} to ${item.attributes.to_year}`,
      uid: item.attributes.uid,
    }));
    setConcatenatedYears(years);
  }, [fetchUniversityData?.data]);

  return (
    <DepartmentComponent
      formik={formik}
      data={fetchUniversityData?.data || []}
      educationalist={educationaListData?.edu_unit_list || []}
      fromYearList={academicYearData?.data?.from_year || []}
      toYearList={toYearList}
      isModalOpen={isModalOpen}
      toggleModalOpen={toggleModalOpen}
      handleFormSubmit={handleFormSubmit}
      handleOnCancel={handleOnCancel}
      components={components}
      handleAddComponent={handleAddComponent}
      handleRemoveComponent={handleRemoveComponent}
      handleComponentChange={handleComponentChange}
      handleEducationalistChange={handleEducationalistChange}
      selectedEducationalist={selectedEducationalist}
      selectedEducationalistLabel={selectedEducationalistLabel}
      handleEduUnitChange={handleEduUnitChange}
      handleDepartmentChange={handleDepartmentChange}
      departments={departments}
      selectedDepartmentLabel={selectedDepartmentLabel}
      selectedDepartmentValue={selectedDepartmentValue}
      selectedAction={selectedAction}
      handleDownloadReport={handleDownloadReport}
      handleCreateModal={handleCreateModal}
      concatenatedYears={concatenatedYears}
    />
  );
};

export default Department;
