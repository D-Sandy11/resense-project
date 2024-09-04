/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState } from "react";
import { useFormik } from "formik";

import DepartmentComponent from "@/features/VisionAndMission/DepartmentLevel/components/index";

import { skipToken } from "@reduxjs/toolkit/query";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";

import { AntdUpload, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";
import { setNotification } from "@/shared/Notification/slice";
import { IFileElement } from "@/shared/DigitalOceanDocsUtils/Components/FilesList";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";

import visionMissionDepartmentApi, {
  useAcademicListQuery,
  useAddDepartmentMutation,
  useDepartmentListQuery,
  useDownloadReportMutation,
  useEducationaUnitListQuery,
  useListDepartmentQuery,
} from "@/features/VisionAndMission/DepartmentLevel/api";
import {
  useDeleteDocumentsMutation,
  useLazyListDocumentsQuery,
  useUploadDocumentMutation,
} from "@/shared/DigitalOceanDocsUtils/api";

import {
  createInitialValues,
  createValidationSchema,
  downloadInitalValues,
  downloadValidationSchema,
} from "@/features/VisionAndMission/DepartmentLevel/utils";
import translator from "@/i18n/translator";

import { DOWNLOAD, UNIVERSITY, VISION_AND_MISSION_TYPE } from "@/features/VisionAndMission/contants";
import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import { SUCCESS } from "@/utils/constants/appConstants";

import { IDocumentsPathArray, UploadedFile } from "@/features/VisionAndMission/UniversityInstituteLevel/univerisity";

import {
  IDepartmentListProps,
  IEducationalProps,
  ISelctListProps,
  IVisionAndMissionData,
  IVisionAndMissionRequest,
} from "@/features/VisionAndMission/DepartmentLevel/department";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";

const { DEPARTMENT } = API_TAG_TYPES;

const Department = () => {
  const {
    data: {
      attributes: { organisation_type, org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);
  const [components, setComponents] = useState([{ label: "1", description: "" }]);

  const [selectedEducationalist, setSelectedEducationalist] = useState<string>("");
  const [selectedEducationalistLabel, setSelectedEducationalistLabel] = useState<string>("");

  const [selectedDepartmentLabel, setSelectedDepartmentLabel] = useState<string>("");
  const [selectedDepartmentValue, setSelectedDepartmentValue] = useState<string>("");
  const [selectedAction, setSelectedAction] = useState("");
  const [concatenatedYears, setConcatenatedYears] = useState<{ value: string; label: string; uid: string }[]>([]);

  const [toYearList, setToYearList] = useState<ISelctListProps[]>([]);
  const [uploadDocument] = useUploadDocumentMutation();

  const [shouldFetchEduData, setShouldFetchEduData] = useState(false);

  useEffect(() => {
    if (organisation_type === UNIVERSITY) {
      setShouldFetchEduData(true);
    } else {
      setShouldFetchEduData(false);
    }
  }, [organisation_type]);

  const { data: educationaListData, refetch: refetchEduData } = useEducationaUnitListQuery(undefined, {
    skip: !shouldFetchEduData,
  });

  const [filteredEducationList, setFilteredEducationList] = useState<IEducationalProps[]>([]);

  useEffect(() => {
    if (educationaListData) {
      const filteredList = educationaListData?.edu_unit_list.filter(
        (eduUnit) => eduUnit.is_department_exist && eduUnit.departments.length > 0,
      );
      setFilteredEducationList(filteredList);
    }
  }, [educationaListData]);

  const { data: departmentListData, refetch } = useDepartmentListQuery();

  useEffect(() => {
    refetch();
  }, [departmentListData]);

  const { data: fetchUniversityData } = useListDepartmentQuery(
    selectedEducationalist && selectedDepartmentValue
      ? { edu_unit_uid: selectedEducationalist, dept_uid: selectedDepartmentValue }
      : organisation_type !== UNIVERSITY && selectedDepartmentValue
        ? { dept_uid: selectedDepartmentValue }
        : selectedEducationalist
          ? { edu_unit_uid: selectedEducationalist }
          : skipToken,
  );

  const { data: academicYearData, refetch: refectchAcademicYear } = useAcademicListQuery(
    isModalOpen
      ? selectedEducationalist && selectedDepartmentValue
        ? { edu_unit_uid: selectedEducationalist, dept_uid: selectedDepartmentValue }
        : selectedDepartmentValue
          ? { dept_uid: selectedDepartmentValue }
          : organisation_type === UNIVERSITY
            ? { edu_unit_uid: selectedEducationalist }
            : {}
      : skipToken,
  );

  useEffect(() => {
    if (organisation_type === UNIVERSITY) {
      if (educationaListData?.edu_unit_list && educationaListData.edu_unit_list.length > 0) {
        const firstUnit = educationaListData.edu_unit_list[0];
        setSelectedEducationalist(firstUnit.value);
        setSelectedEducationalistLabel(firstUnit.label);
        if (firstUnit.departments && firstUnit.departments.length > 0) {
          setSelectedDepartmentValue(firstUnit.departments[0].value);
          setSelectedDepartmentLabel(firstUnit.departments[0].label);
          setDepartments(firstUnit.departments);
        }
      }
    }
  }, [educationaListData]);

  useEffect(() => {
    if (organisation_type !== UNIVERSITY && departmentListData?.data?.department_list) {
      const firstDepartment = departmentListData.data.department_list[0];
      if (firstDepartment) {
        setSelectedDepartmentValue(firstDepartment.value);
        setSelectedDepartmentLabel(firstDepartment.label);
      }
    }
  }, [organisation_type, departmentListData]);

  useEffect(() => {
    if (shouldFetchEduData) {
      refetchEduData();
    }
  }, [org_uid, shouldFetchEduData]);

  useEffect(() => {
    if (selectedEducationalist) {
      fetchUniversityData;
    }
  }, [selectedEducationalist]);

  useEffect(() => {
    if (isModalOpen) {
      refectchAcademicYear();
    }
  }, [isModalOpen, refectchAcademicYear]);

  useEffect(() => {
    if (fetchUniversityData?.data) {
      const selectedUnit = educationaListData?.edu_unit_list.find((unit) => unit.value === selectedEducationalist);
      if (selectedUnit) {
        setDepartments(selectedUnit.departments);
        if (selectedUnit.departments.length > 0) {
          handleDepartmentChange(selectedUnit.departments[0].value, selectedUnit.departments[0]);
        }
      }
    }
  }, [selectedEducationalist, educationaListData]);

  const [departments, setDepartments] = useState<IDepartmentListProps[]>([]);
  const [addUniveristyMuatation] = useAddDepartmentMutation();

  // Download report mutation extracting the downloadreposrt and isSuccess
  const [downloadReport, { data: downloadReportData, isSuccess: isDownloadSuccess }] = useDownloadReportMutation();

  const handleEduUnitChange = (value: string, option: IEducationalProps) => {
    handleEducationalistChange(value, option);
    const selectedUnit = educationaListData?.edu_unit_list.find((unit) => unit.value === value);
    setDepartments(selectedUnit ? selectedUnit.departments : []);
    if (selectedUnit && selectedUnit.departments.length > 0) {
      handleDepartmentChange(selectedUnit.departments[0].value, selectedUnit.departments[0]);
    } else {
      handleDepartmentChange("", { value: "", label: "", type: "" });
    }
  };

  const handleDepartmentChange = (value: string, option: IDepartmentListProps) => {
    formik.setFieldValue("department", value);
    setSelectedDepartmentLabel(option?.label);
    setSelectedDepartmentValue(value);
  };

  const handleEducationalistChange = async (value: string, option: ISelctListProps) => {
    formik.setFieldValue("educationalist", value);
    setSelectedEducationalist(value);
    setSelectedEducationalistLabel(option?.label);
  };

  const handleOnCreate = async (values: IVisionAndMissionRequest) => {
    // Determine whether to include edu_unit_uid based on organization type
    let edu_unit_uid;
    if (organisation_type === UNIVERSITY) {
      edu_unit_uid = values.edu_unit_uid === org_uid ? "" : selectedEducationalist;
    }

    if (formik.values.documents && formik.values.documents.length > 0) {
      const visionAndMissionRequest = {
        vision_and_mission: {
          dept_uid: selectedDepartmentValue,
          from_year: values.from_year,
          to_year: values.to_year,
          vision: values.vision,
          vision_approved_in: values.vision_approved_in,
          mission: values.mission,
          mission_approved_in: values.mission_approved_in,
          mission_components: components,
          ...(edu_unit_uid !== undefined && { edu_unit_uid }),
        },
      };

      const response = await addUniveristyMuatation(visionAndMissionRequest);

      const { data } = response;

      if (data?.success) {
        await uploadDocumentToDigitalOcean(response?.data?.data?.attributes?.uid);
      }
    } else {
      formik.errors.documents = translator("visiosnAndMission.validations.documentsRequired");
    }
    formik.resetForm(); //resetting the form
    toggleModalOpen(); // clode the modal
    setComponents([{ label: "1", description: "" }]); // Resetting components to its original state
  };

  const handleOnDownload = async () => {
    const visionAndMissionUids = concatenatedYears
      .filter((year) => formik.values.academicYears.includes(year.value))
      .map((year) => year.uid);

    const downloadParams = {
      edu_unit_uid: organisation_type === UNIVERSITY ? selectedEducationalist : undefined,
      dept_uid: selectedDepartmentValue !== "" ? selectedDepartmentValue : undefined,
      vision_and_mission_uids: visionAndMissionUids,
    };

    try {
      await downloadReport(downloadParams).unwrap();
    } catch (error) {
      console.error("Download failed:", error);
      // Handle error (e.g., show error message to user)
    }
  };

  useEffect(() => {
    if (isDownloadSuccess && downloadReportData) {
      // Create a Blob URL and download the file
      const blob = new Blob([downloadReportData], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "vision_and_mission.xlsx");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      // Close the modal or perform any other actions after successful download
      formik.resetForm();
      toggleModalOpen();
    }
  }, [isDownloadSuccess, downloadReportData]);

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
    setComponents([{ label: "1", description: "" }]);
    formik.setFieldValue("documents", []);
  };

  const formik = useFormik({
    initialValues: selectedAction === DOWNLOAD ? downloadInitalValues : createInitialValues,
    validationSchema: selectedAction === DOWNLOAD ? downloadValidationSchema : createValidationSchema,
    onSubmit: (values) => handleOnSubmit(values as unknown as IVisionAndMissionRequest),
  });

  useEffect(() => {
    const selectedFromYear = formik.values.from_year;
    const fromYearData = academicYearData?.data?.from_year.find(
      (year: ISelctListProps) => year.value === selectedFromYear,
    );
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
    const years = fetchUniversityData?.data?.map((item: IVisionAndMissionData) => ({
      value: `${item.attributes.from_year} to ${item.attributes.to_year}`,
      label: `${item.attributes.from_year} to ${item.attributes.to_year}`,
      uid: item.attributes.uid,
    }));
    setConcatenatedYears(years);
  }, [fetchUniversityData?.data]);

  const uploadDocumentToDigitalOcean = async (visionMissionUid: string, filesArray: File[] = []) => {
    const documentsPathArray: IDocumentsPathArray[] = [];
    let results: boolean[];

    const filesArrayToIterate = filesArray.length > 0 ? filesArray : formik.values.documents;

    try {
      const uploadPromises = filesArrayToIterate?.map(async (file: File) => {
        const filePath = `${s3ClientSingleton.bucketName}/${org_uid}/${SCHEMA_NAMES.VISION_AND_MISSION}/${visionMissionUid}/${file.name}`;
        documentsPathArray.push({ documentName: file.name, documentPath: filePath });
        const result = await s3ClientSingleton.uploadFile(filePath, file);
        return result;
      });

      results = await Promise.all(uploadPromises);

      const allUploadsSuccessful = results.every((result) => result === true);

      if (allUploadsSuccessful) {
        uploadFileApiCall(documentsPathArray, visionMissionUid);
      }
    } catch (error) {
      console.error("One or more file uploads failed:", error);
    }
  };

  const uploadFileApiCall = async (documentsArray: IDocumentsPathArray[], erpCoordinatorUid: string) => {
    try {
      const documentsRequestArray = documentsArray?.map((doc) => ({
        file_name: doc.documentName,
        url: doc.documentPath,
        resourceable_id: erpCoordinatorUid,
        resourceable_type: VISION_AND_MISSION_TYPE,
        org_uid,
      }));

      const saveDocUrlsToBackendRequestParams = {
        documents: documentsRequestArray,
      };

      const response = await uploadDocument(saveDocUrlsToBackendRequestParams);

      if (response?.data) {
        dispatch(visionMissionDepartmentApi.util.invalidateTags([DEPARTMENT]));
        dispatch(setNotification({ type: SUCCESS, message: translator("documents.documentsUploadSuccess") }));
      }
    } catch (error) {
      console.error("Error while multiple files api call", error);
    }
  };

  const maxSizeMB = 5;
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  const onFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
    const { file } = info;

    // Get the current document list from the form values
    let uploadedDocList: UploadedFile[] = formik.values.documents || [];

    // Handle file removal
    if (file.status === "removed") {
      uploadedDocList = uploadedDocList.filter((existingFile: UploadedFile) => existingFile.uid !== file.uid);
    } else {
      // Handle file addition
      const existingFile = uploadedDocList.find((existingFile: UploadedFile) => existingFile.uid === file.uid);

      if (!existingFile) {
        uploadedDocList.push({
          uid: file.uid,
          name: file.name,
          status: file.status ?? "done",
          originFileObj: file.originFileObj as File,
        });
      }
    }

    // Update the form with the new document list
    formik.setFieldValue("documents", uploadedDocList);
  };

  const dispatch = useAppDispatch();

  const beforeUpload = (file: File) => {
    if (file.size > maxSizeBytes) {
      dispatch(
        setNotification({
          type: SUCCESS,
          message: `${file.name} ${translator("erpCoordinator.beforeUploadMsg")} ${maxSizeMB} MB.`,
        }),
      );
      return AntdUpload.LIST_IGNORE;
    }
    return false;
  };

  const uploadSingleDocumentToDigitalOcean = async (visionMissionUid: string, file: any) => {
    const documentsPathArray = [];
    const filePath = `${s3ClientSingleton.bucketName}/${org_uid}/${SCHEMA_NAMES.VISION_AND_MISSION}/${visionMissionUid}/${file.name}`;
    documentsPathArray.push({ documentName: file.name, documentPath: filePath });

    const response = await s3ClientSingleton.uploadFile(filePath, file);
    if (response) {
      uploadFileApiCall(documentsPathArray, visionMissionUid);
    }
  };

  const handleUploadFile = (file: UploadFile<File>, visionMissionUid: string) => {
    const fileObj = {
      uid: file.uid,
      name: file.name,
      status: file.status ?? "done",
      originFileObj: file.originFileObj as File,
    };
    uploadSingleDocumentToDigitalOcean(visionMissionUid, fileObj);
  };

  const handleDownloadFile = async (filePath: string) => {
    try {
      await s3ClientSingleton.downloadFile(filePath);
    } catch (error) {
      console.error("File download fail");
    }
  };

  const [deleteDocuments] = useDeleteDocumentsMutation();

  const [filesListMap, setFilesListMap] = useState<Record<string, IFileElement[]>>({});

  const [trigger] = useLazyListDocumentsQuery();

  useEffect(() => {
    const fetchData = async () => {
      if (!fetchUniversityData?.data) return;

      const map: Record<string, IFileElement[]> = {};

      const fetchDocumentsForUid = async (uid: string) => {
        const response = await trigger({
          org_uid: org_uid,
          resourceable_type: VISION_AND_MISSION_TYPE,
          resourceable_id: uid,
        });
        if (response?.data?.success) {
          map[uid] = response.data.data;
        }
      };

      const fetchAllDocuments = async () => {
        for (const item of fetchUniversityData.data) {
          const uid = item.attributes.uid;
          if (item.attributes.number_of_documents > 0) await fetchDocumentsForUid(uid);
        }
      };

      await fetchAllDocuments();
      setFilesListMap(map);
    };

    fetchData();
  }, [org_uid, fetchUniversityData?.data, trigger]);

  const deleteSingleDocumentFromDB = async (documentUid: string) => {
    try {
      const deleteApiCallResponse = await deleteDocuments(documentUid);
      if (deleteApiCallResponse) {
        dispatch(visionMissionDepartmentApi.util.invalidateTags([DEPARTMENT]));
      }
    } catch (error) {
      console.error("Document delete failed", error);
    }
  };

  const deleteDocumentFromDigitalOcean = async (filePath: string) => {
    const deleteFromDigitalOceanResponse = await s3ClientSingleton.deleteFile(filePath);
    return deleteFromDigitalOceanResponse;
  };

  const handleDeleteFile = async (filePath: string, documentUid: string) => {
    const deleteFromDigitalOceanResponse = await deleteDocumentFromDigitalOcean(filePath);
    if (deleteFromDigitalOceanResponse) {
      await deleteSingleDocumentFromDB(documentUid);
    }
  };

  const handleViewFileClick = (doc: string) => {
    s3ClientSingleton.viewFile(doc);
  };

  return (
    <DepartmentComponent
      formik={formik}
      data={fetchUniversityData?.data || []}
      educationalist={filteredEducationList || []}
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
      beforeUpload={beforeUpload}
      handleDeleteFile={handleDeleteFile}
      handleDownloadFile={handleDownloadFile}
      handleUploadFile={handleUploadFile}
      onFileChange={onFileChange}
      handleViewFileClick={handleViewFileClick}
      filesListArray={filesListMap}
      canCreate={fetchUniversityData?.can_create}
      departmentList={departmentListData?.data?.department_list || []}
    />
  );
};

export default Department;
