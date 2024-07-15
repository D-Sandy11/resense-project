import { useEffect, useState } from "react";
import { useFormik } from "formik";

import { skipToken } from "@reduxjs/toolkit/query";
import { useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import UniverSityInstituteComponent from "@/features/VisionAndMission/UniversityInstituteLevel/components/index";

import {
  useAcademicListQuery,
  useAddUniversityOrInstituteMutation,
  useDownloadReportQuery,
  useEducationaUnitListQuery,
  useListuniversityOrInstituteQuery,
} from "@/features/VisionAndMission/UniversityInstituteLevel/api";

import {
  createInitialValues,
  createValidationSchema,
  downloadInitalValues,
  downloadValidationSchema,
} from "@/features/VisionAndMission/UniversityInstituteLevel/utils";

import {
  ISelctListProps,
  IVisionAndMissionRequest,
} from "@/features/VisionAndMission/UniversityInstituteLevel/univerisity";

import { DOWNLOAD } from "@/features/VisionAndMission/contants";
import { API_URL } from "@/utils/constants/apiConstants";
import {
  IVisionAndMissionAttributes,
  IVisionAndMissionData,
} from "@/features/VisionAndMission/DepartmentLevel/department";

const UniversityInstitute = () => {
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);
  const [components, setComponents] = useState([{ label: "1", description: "" }]);
  const [selectedEducationalist, setSelectedEducationalist] = useState<string>("");
  const [selectedEducationalistLabel, setSelectedEducationalistLabel] = useState<string>("");
  const [selectedAction, setSelectedAction] = useState<string>("");
  const [toYearList, setToYearList] = useState<ISelctListProps[]>([]);
  const [shouldFetch, setShouldFetch] = useState<boolean>(false);
  const [concatenatedYears, setConcatenatedYears] = useState<{ value: string; label: string; uid: string }[]>([]);

  const { data: educationaListData } = useEducationaUnitListQuery();
  const { data: fetchUniversityData } = useListuniversityOrInstituteQuery(
    selectedEducationalist !== attributes.org_uid ? { edu_unit_uid: selectedEducationalist } : "",
  );
  const { data: academicYearData } = useAcademicListQuery(
    isModalOpen
      ? selectedEducationalist !== attributes.org_uid
        ? { edu_unit_uid: selectedEducationalist }
        : ""
      : skipToken,
  );

  const [addUniveristyMuatation] = useAddUniversityOrInstituteMutation();

  const [downloadParams, setDownloadParams] = useState<{
    edu_unit_uid: string | undefined;
    vision_and_mission_uids: string[];
  }>({ edu_unit_uid: "", vision_and_mission_uids: [""] });

  const { data: downloadReportData } = useDownloadReportQuery(
    shouldFetch ? downloadParams || { edu_unit_uid: "", vision_and_mission: [] } : skipToken,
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

  const handleEducationalistChange = async (value: string, option: ISelctListProps) => {
    formik.setFieldValue("educationalist", value);
    setSelectedEducationalist(value);
    setSelectedEducationalistLabel(option.label);
  };

  const handleOnCreate = async (values: IVisionAndMissionRequest) => {
    const response = await addUniveristyMuatation({
      vision_and_mission: {
        edu_unit_uid: values.edu_unit_uid,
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

  const handleOnSubmit = (values: IVisionAndMissionRequest) => {
    switch (selectedAction) {
      case DOWNLOAD:
        return handleOnDownload();
      default:
        return handleOnCreate(values as IVisionAndMissionRequest);
    }
  };

  const handleOnDownload = () => {
    const visionAndMissionUids = concatenatedYears
      .filter((year) => formik.values.academicYears.includes(year.value))
      .map((year) => year.uid);

    const downloadParams = {
      edu_unit_uid: selectedEducationalist !== attributes.org_uid ? selectedEducationalist : undefined,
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
    onSubmit: (values) => handleOnSubmit(values as unknown as IVisionAndMissionAttributes),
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
    <UniverSityInstituteComponent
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
      selectedAction={selectedAction}
      handleDownloadReport={handleDownloadReport}
      handleCreateModal={handleCreateModal}
      concatenatedYears={concatenatedYears}
    />
  );
};

export default UniversityInstitute;
