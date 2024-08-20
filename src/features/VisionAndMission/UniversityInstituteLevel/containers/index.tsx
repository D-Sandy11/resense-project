/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useFormik } from "formik";

import UniverSityInstituteComponent from "@/features/VisionAndMission/UniversityInstituteLevel/components/index";

import visionMissionuniversityApi, {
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

import { AntdUpload, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";
import { IFileElement } from "@/shared/DigitalOceanDocsUtils/Components/FilesList";
import { setNotification } from "@/shared/Notification/slice";
import { skipToken } from "@reduxjs/toolkit/query";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import translator from "@/i18n/translator";

import {
  useDeleteDocumentsMutation,
  useLazyListDocumentsQuery,
  useUploadDocumentMutation,
} from "@/shared/DigitalOceanDocsUtils/api";

import { SUCCESS } from "@/utils/constants/appConstants";
import { DOWNLOAD, UNIVERSITY, VISION_AND_MISSION_TYPE } from "@/features/VisionAndMission/contants";
import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import { API_URL } from "@/utils/constants/apiConstants";

import {
  IVisionAndMissionAttributes,
  IVisionAndMissionData,
} from "@/features/VisionAndMission/DepartmentLevel/department";
import {
  IDocumentsPathArray,
  ISelctListProps,
  IVisionAndMissionRequest,
  UploadedFile,
} from "@/features/VisionAndMission/UniversityInstituteLevel/univerisity";

const UniversityInstitute = () => {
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
  const [selectedAction, setSelectedAction] = useState<string>("");
  const [toYearList, setToYearList] = useState<ISelctListProps[]>([]);
  const [shouldFetch, setShouldFetch] = useState<boolean>(false);
  const [concatenatedYears, setConcatenatedYears] = useState<{ value: string; label: string; uid: string }[]>([]);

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

  const { data: fetchUniversityData, refetch: refetchData } = useListuniversityOrInstituteQuery(
    organisation_type === UNIVERSITY ? { edu_unit_uid: selectedEducationalist } : "",
  );
  const { data: academicYearData, refetch: refectchAcademicYear } = useAcademicListQuery(
    isModalOpen ? (organisation_type === UNIVERSITY ? { edu_unit_uid: selectedEducationalist } : "") : skipToken,
  );

  useEffect(() => {
    if (educationaListData?.edu_unit_list && educationaListData.edu_unit_list.length > 0) {
      const firstUnit = educationaListData.edu_unit_list[0];
      setSelectedEducationalist(firstUnit.value);
      setSelectedEducationalistLabel(firstUnit.label);
    }
  }, [educationaListData]);

  const [addUniveristyMuatation] = useAddUniversityOrInstituteMutation();
  const [uploadDocument] = useUploadDocumentMutation();

  const [downloadParams, setDownloadParams] = useState<{
    edu_unit_uid: string | undefined;
    vision_and_mission_uids: string[];
  }>({ edu_unit_uid: "", vision_and_mission_uids: [""] });

  const { data: downloadReportData } = useDownloadReportQuery(
    shouldFetch ? downloadParams || { edu_unit_uid: "", vision_and_mission: [] } : skipToken,
  );

  useEffect(() => {
    refetchData();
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

  const handleEducationalistChange = async (value: string, option: ISelctListProps) => {
    formik.setFieldValue("educationalist", value);
    setSelectedEducationalist(value);
    setSelectedEducationalistLabel(option?.label);
  };

  const handleOnCreate = async (values: IVisionAndMissionRequest) => {
    const edu_unit_uid = organisation_type === UNIVERSITY ? selectedEducationalist : "";
    if (formik.values.documents && formik.values.documents.length > 0) {
      const response = await addUniveristyMuatation({
        vision_and_mission: {
          edu_unit_uid,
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
        await uploadDocumentToDigitalOcean(response?.data?.data?.attributes?.uid);
        toggleModalOpen();
        formik.resetForm();
        setComponents([{ label: "1", description: "" }]);
      }
    } else {
      formik.errors.documents = translator("visiosnAndMission.validations.documentsRequired");
    }
  };

  const handleOnSubmit = (values: IVisionAndMissionRequest) => {
    switch (selectedAction) {
      case DOWNLOAD:
        refetchData().then(() => {
          handleOnDownload();
        });
        break;
      default:
        return handleOnCreate(values as IVisionAndMissionRequest);
    }
  };

  const handleOnDownload = async () => {
    dispatch(visionMissionuniversityApi.util.invalidateTags([UNIVERSITY]));
    const visionAndMissionUids = concatenatedYears
      .filter((year) => formik.values.academicYears.includes(year.value))
      .map((year) => year.uid);

    const downloadParams = {
      edu_unit_uid: organisation_type === UNIVERSITY ? selectedEducationalist : undefined,
      vision_and_mission_uids: visionAndMissionUids,
    };

    setShouldFetch(true);
    setDownloadParams(downloadParams);
  };

  useEffect(() => {
    if (shouldFetch && downloadReportData?.success) {
      const fileUrl = `${API_URL}/${downloadReportData.file_path}`;
      const newTab = window.open(fileUrl, "_blank");
      if (newTab) {
        newTab.focus();
      }
      toggleModalOpen();
      setShouldFetch(false);
      formik.resetForm();
    }
  }, [shouldFetch, downloadReportData]);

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
    enableReinitialize: true,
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
        dispatch(visionMissionuniversityApi.util.invalidateTags(["university"]));
        dispatch(setNotification({ type: SUCCESS, message: translator("documents.documentsUploadSuccess") }));
      }
    } catch (error) {
      console.error("Error while multiple files api call", error);
    }
  };

  const maxSizeMB = 5;
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  const onFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
    const fileList: UploadedFile[] = info.fileList.map((file) => {
      return {
        uid: file.uid,
        name: file.name,
        status: file.status ?? "done",
        originFileObj: file.originFileObj as File,
      };
    });

    const uploadedDocList: any = formik?.values.documents?.map((file) => file) || [];

    // Create a set of existing UIDs for quick lookup
    const existingUIDs = new Set(uploadedDocList.map((file: any) => file.uid));

    fileList.forEach((file) => {
      if (!existingUIDs.has(file.uid)) {
        uploadedDocList.push(file.originFileObj);
      }
    });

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

  const deleteSingleDocumentFromDB = async (documentUid: string) => {
    try {
      const deleteApiCallResponse = await deleteDocuments(documentUid);
      if (deleteApiCallResponse) {
        dispatch(visionMissionuniversityApi.util.invalidateTags(["university"]));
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
    <>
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
        beforeUpload={beforeUpload}
        onFileChange={onFileChange}
        handleDeleteFile={handleDeleteFile}
        handleDownloadFile={handleDownloadFile}
        handleUploadFile={handleUploadFile}
        handleViewFileClick={handleViewFileClick}
        filesListArray={filesListMap}
        canCreate={fetchUniversityData?.can_create}
      />
    </>
  );
};

export default UniversityInstitute;
