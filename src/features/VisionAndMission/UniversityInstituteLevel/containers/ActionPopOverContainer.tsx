/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import { skipToken } from "@reduxjs/toolkit/query";

import UniversityDeleteModal from "@/features/VisionAndMission/UniversityInstituteLevel/components/UniversityDeleteModal";
import UniversityComponentModal from "@/features/VisionAndMission/UniversityInstituteLevel/components/UniversityComponentModal";

import { AntdUpload, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import { setNotification } from "@/shared/Notification/slice";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";
import { IFileElement } from "@/shared/DigitalOceanDocsUtils/Components/FilesList";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import translator from "@/i18n/translator";

import {
  initialValues,
  universityActionList,
  validationSchema,
} from "@/features/VisionAndMission/UniversityInstituteLevel/utils";

import visionMissionuniversityApi, {
  useAcademicListQuery,
  useDeleteUniversityOrInstituteMutation,
  useEducationaUnitListQuery,
  useFreezeUniversityOrInstituteMutation,
  useShowUniversityOrInstituteQuery,
  useUpdateUniversityOrInstituteMutation,
} from "@/features/VisionAndMission/UniversityInstituteLevel/api";
import {
  useDeleteDocumentsMutation,
  useLazyListDocumentsQuery,
  useUploadDocumentMutation,
} from "@/shared/DigitalOceanDocsUtils/api";

import { FREEZE, DELETE, EDIT, UNFREEZE, VISION_AND_MISSION_TYPE, DONE } from "@/features/VisionAndMission/contants";
import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import { SUCCESS } from "@/utils/constants/appConstants";

import {
  IActionPopoverContainerUniversityProps,
  IFreezeRequest,
  ISelctListProps,
  IVisionAndMission,
  IVisionAndMissionAttributes,
  IMissionComponent,
  UploadedFile,
  IDocumentsPathArray,
  IDocumentAttributes,
} from "@/features/VisionAndMission/UniversityInstituteLevel/univerisity";

const UniversityActionPopOver: React.FC<IActionPopoverContainerUniversityProps> = ({ item }) => {
  const {
    data: {
      attributes: { org_uid },
    },
  } = useAppSelector((state: RootState) => state.login);

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [selectedAction, setSelectedAction] = useState<string>("");
  const [components, setComponents] = useState<IMissionComponent[]>([{ label: "1", description: "" }]);
  const [selectedEducationalist, setSelectedEducationalist] = useState<string>("");
  const [selectedEducationalistLabel, setSelectedEducationalistLabel] = useState<string>("");

  const [updateUniversity] = useUpdateUniversityOrInstituteMutation();
  const [deleteUniversity] = useDeleteUniversityOrInstituteMutation();
  const [freezeUniversity] = useFreezeUniversityOrInstituteMutation();
  const { data: showUniversityData, refetch } = useShowUniversityOrInstituteQuery(
    isModalOpen ? { uid: item.attributes.uid } : skipToken,
  );
  const { data: academicYearData } = useAcademicListQuery(
    isModalOpen ? { edu_unit_uid: item.attributes.edu_unit_uid } : skipToken,
  );
  const { data: educationaListData } = useEducationaUnitListQuery();

  const permissions = {
    can_update: item.attributes.can_update,
    can_freeze: item.attributes.can_freeze,
    can_unfreeze: item.attributes.can_unfreeze,
    can_delete: item.attributes.can_delete,
  };

  const actionListArray = universityActionList(permissions);

  const isDeleteAction = selectedAction === DELETE;
  const isFreezeAction = selectedAction === FREEZE;
  const isunFreezeAction = selectedAction === UNFREEZE;

  useEffect(() => {
    if (isModalOpen) {
      fetchEducationalUnitLabel();
      refetch();
    }
  }, [isModalOpen, refetch]);

  useEffect(() => {
    if (showUniversityData) {
      setComponents(showUniversityData.data.attributes.mission_components);
    }
  }, [showUniversityData]);

  useEffect(() => {
    if (educationaListData?.edu_unit_list && educationaListData.edu_unit_list.length > 0) {
      setSelectedEducationalist(educationaListData.edu_unit_list[0].value);
      setSelectedEducationalistLabel(educationaListData.edu_unit_list[0].label);
    }
  }, [educationaListData]);

  const fetchEducationalUnitLabel = async () => {
    const unit = educationaListData?.edu_unit_list.find((unit) => unit.value === item.attributes.edu_unit_uid);
    if (unit) {
      setSelectedEducationalistLabel(unit.label);
    }
  };

  const handleEducationalistChange = (value: string, option: ISelctListProps) => {
    formik.setFieldValue("educationalist", value);
    setSelectedEducationalist(value);
    setSelectedEducationalistLabel(option.label);
  };

  const handleOnUpdate = async (values: IVisionAndMissionAttributes) => {
    const universityData: IVisionAndMission = {
      vision_and_mission: {
        ...values,
        mission_components: components,
      },
    };

    const response = await updateUniversity({
      id: item.attributes.uid,
      data: universityData,
    });

    const { data } = response;

    if (data?.success) {
      handleOnEditDocuments(response?.data?.data?.attributes?.uid, formik?.values?.documents);
      toggleModal();
      formik.resetForm();
      setSelectedAction("");
    }
  };

  const handleOnDelete = async () => {
    const response = await deleteUniversity(item.attributes.uid);
    const { data } = response;
    if (data?.success) {
      if (data?.data?.attributes.number_of_documents)
        await deleteAllDocumentsForErpCoordinatorFromDigitalOcean(item?.attributes?.uid);

      setIsModalOpen(!isModalOpen);
      formik.resetForm();
    }
  };

  const handleOnFreeze = async () => {
    const freezeStatus: IFreezeRequest = {
      vision_and_mission: {
        is_freeze: true,
      },
    };

    const response = await freezeUniversity({
      id: item.attributes.uid,
      data: freezeStatus,
    });

    const { data } = response;
    if (data?.success) {
      toggleModal();
      formik.resetForm();
    }
  };

  const handleOnUnFreeze = async () => {
    const freezeStatus: IFreezeRequest = {
      vision_and_mission: {
        is_freeze: false,
      },
    };

    const response = await freezeUniversity({
      id: item.attributes.uid,
      data: freezeStatus,
    });

    const { data } = response;
    if (data?.success) {
      toggleModal();
      formik.resetForm();
    }
  };

  const handleOnSubmit = (values: IVisionAndMissionAttributes) => {
    switch (selectedAction) {
      case EDIT:
        return handleOnUpdate(values as IVisionAndMissionAttributes);
      case FREEZE:
        return handleOnFreeze();
      case UNFREEZE:
        return handleOnUnFreeze();
      case DELETE:
        return handleOnDelete();
      default:
        break;
    }
  };

  const universityValues = {
    ...showUniversityData?.data?.attributes,
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: showUniversityData ? universityValues : initialValues,
    validationSchema: selectedAction === EDIT && validationSchema,
    onSubmit: (values) => handleOnSubmit(values as IVisionAndMissionAttributes),
  });

  const handleAddComponent = () => {
    const newComponent: IMissionComponent = {
      uid: Math.random().toString(8),
      label: (components.length + 1).toString(),
      description: "",
      is_removable: false,
    };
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

  const [filesListMap, setFilesListMap] = useState<Record<string, IDocumentAttributes[]>>({});
  const [trigger] = useLazyListDocumentsQuery();

  useEffect(() => {
    const fetchData = async () => {
      if (!item.attributes.uid) return;
      const response = await trigger({
        org_uid: org_uid,
        resourceable_type: VISION_AND_MISSION_TYPE,
        resourceable_id: item.attributes.uid,
      });

      if (response?.data?.success) {
        setFilesListMap((prevMap) => ({
          ...prevMap,
          [item.attributes.uid]: response.data?.data as IDocumentAttributes[],
        }));
      }
    };

    fetchData();
  }, [org_uid, item.attributes.uid, trigger]);

  const [deleteDocuments] = useDeleteDocumentsMutation();

  const deleteAllDocumentsFromDB = async (documents: IFileElement[]) => {
    try {
      const response = documents?.map(async (doc: IFileElement) => {
        const deleteApiCallResponse = await deleteDocuments(doc?.attributes?.uid);
        return deleteApiCallResponse;
      });

      console.log("All documents deleted successfully", response);
    } catch (error) {
      console.log("Error while deleting documents", error);
    }
  };

  const deleteAllDocumentsForErpCoordinatorFromDigitalOcean = async (erpCoordinatorUid: string) => {
    try {
      const filePath = `${s3ClientSingleton.bucketName}/${org_uid}/${SCHEMA_NAMES.VISION_AND_MISSION}/${erpCoordinatorUid}`;

      const deleteFromDigitalOceanResponse = await s3ClientSingleton.deleteFile(filePath);

      if (deleteFromDigitalOceanResponse && formik?.values?.documents) {
        deleteAllDocumentsFromDB(formik.values.documents);
      }
    } catch (error) {
      console.log("Documents delete failed", error);
    }
  };

  const [uploadDocument] = useUploadDocumentMutation();

  const maxSizeMB = 5;
  const maxSizeBytes = maxSizeMB * 1024 * 1024;

  const onFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
    const fileList: UploadedFile[] = info.fileList.map((file) => {
      return {
        uid: file.uid,
        name: file.name,
        status: file.status ?? DONE,
        originFileObj: file.originFileObj as File,
      };
    });

    const uploadedDocList: any = formik?.values.documents?.map((file: File) => file) || [];

    // Create a set of existing UIDs for quick lookup
    const existingUIDs = new Set(uploadedDocList.map((file: any) => file.uid));

    fileList.forEach((file) => {
      if (!existingUIDs.has(file.uid)) {
        uploadedDocList.push(file.originFileObj);
      }
    });

    formik.setFieldValue(
      "documents",
      // fileList.map((file) => file.originFileObj),
      uploadedDocList,
    );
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
      return AntdUpload.LIST_IGNORE; // This will prevent the file from being added to the list
    }
    return false;
  };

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

      console.log("All files uploaded to digital ocean successfully:", results);

      const allUploadsSuccessful = results.every((result) => result === true);
      console.log("All uploads successful:", allUploadsSuccessful);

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

      // TODO:
      // const allUploadsSuccessful = response?.data?.data.every((response) => result === true);

      // if (allUploadsSuccessful) {
      // refetchErpCoordinatorsListApi();
      if (response?.data) {
        dispatch(visionMissionuniversityApi.util.invalidateTags(["university"]));
        // }
        dispatch(setNotification({ type: SUCCESS, message: translator("documents.documentsUploadSuccess") }));
      }

      console.log("Upload files to backend api response", response);
    } catch (error) {
      // TODO: add console.error everywhere
      console.log("Error while multiple files api call", error);
    }
  };

  const handleOnEditDocuments = (erpCoordinatorUid: string, filesList: any) => {
    const newlyUploadedFiles = filesList.filter((file: any) => !file.attributes);

    if (newlyUploadedFiles) {
      const fileList: any = newlyUploadedFiles
        .filter((file: any) => {
          if (file.originFileObj && file.originFileObj.size > maxSizeBytes && file.status === "uploading") {
            return false; // Exclude files that exceed the size limit
          }
          return true;
        })
        .map((file: any) => {
          return {
            uid: file.uid,
            name: file.name,
            status: file.status ?? DONE,
            originFileObj: file.originFileObj as File,
          };
        });

      uploadDocumentToDigitalOcean(erpCoordinatorUid, fileList);
    }
  };

  const deleteSingleDocumentFromDB = async (documentUid: string) => {
    try {
      const deleteApiCallResponse = await deleteDocuments(documentUid);
      if (deleteApiCallResponse) {
        dispatch(visionMissionuniversityApi.util.invalidateTags(["university"]));
      }
    } catch (error) {
      console.log("Document delete failed", error);
    }
  };

  // CODE FOR REFERENCE

  const handleDeleteFile = async (filePath: string, documentUid: string) => {
    const deleteFromDigitalOceanResponse = await deleteDocumentFromDigitalOcean(filePath);
    if (deleteFromDigitalOceanResponse) {
      await deleteSingleDocumentFromDB(documentUid);
    }
  };

  // const handleDeleteFile = async (filePath: string, documentUid: string) => {
  //   try {
  //     // Delete from DigitalOcean
  //     const deleteFromDigitalOceanResponse = await deleteDocumentFromDigitalOcean(filePath);

  //     if (deleteFromDigitalOceanResponse) {
  //       // Delete from the database
  //       await deleteSingleDocumentFromDB(documentUid);

  //       // Update Formik's state to remove the deleted file
  //       formik.setFieldValue(
  //         "documents",
  //         formik.values.documents.filter((doc: IUploadedFile) => doc.uid !== documentUid),
  //       );
  //       fetchDocuments(item.attributes.uid);
  //     }
  //   } catch (error) {
  //     console.error("Error deleting file:", error);
  //     // Optionally, you can show an error notification or message here
  //   }
  // };

  const deleteDocumentFromDigitalOcean = async (filePath: string) => {
    const deleteFromDigitalOceanResponse = await s3ClientSingleton.deleteFile(filePath);
    return deleteFromDigitalOceanResponse;
  };

  const handleDownloadFile = async (filePath: string) => {
    try {
      await s3ClientSingleton.downloadFile(filePath);
    } catch (error) {
      console.log("File download fail");
    }
  };

  const handleViewFileClick = (file: any) => {
    const filePath = file?.originFileObj ? file?.originFileObj?.attributes.url : file?.attributes.url;
    s3ClientSingleton.viewFile(filePath);
  };

  const [listDocuments] = useLazyListDocumentsQuery();

  const fetchDocuments = async (uid: string) => {
    try {
      const response = await listDocuments({
        org_uid: org_uid as string,
        resourceable_id: uid as string,
        resourceable_type: SCHEMA_NAMES.VISION_AND_MISSION,
      }).unwrap();

      formik.setFieldValue("documents", response?.data);
    } catch (error) {
      console.error("Error fetching documents:", error);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      refetch().then(() => {
        fetchDocuments(item.attributes.uid);
      });
    }
  }, [isModalOpen]);

  return (
    <CustomActionPopoverComponent
      formik={formik}
      actionListArray={actionListArray}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      isPrimaryButtonDisabled={
        !isDeleteAction && !isFreezeAction && !isunFreezeAction && !(formik.isValid && formik.dirty)
      }
      toggleModal={toggleModal}
      className="full-screen-modal"
    >
      {selectedAction === EDIT ? (
        <UniversityComponentModal
          formik={formik}
          components={components}
          fromYearList={academicYearData?.data?.from_year || []}
          selectedAction={selectedAction}
          handleAddComponent={handleAddComponent}
          handleRemoveComponent={handleRemoveComponent}
          handleComponentChange={handleComponentChange}
          handleEducationalistChange={handleEducationalistChange}
          selectedEducationalist={selectedEducationalist}
          selectedEducationalistLabel={selectedEducationalistLabel}
          handleDeleteFile={handleDeleteFile}
          handleDownloadFile={handleDownloadFile}
          handleViewFileClick={handleViewFileClick}
          beforeUpload={beforeUpload}
          onFileChange={onFileChange}
          filesListArray={filesListMap}
          uid={item.attributes.uid}
        />
      ) : (
        <UniversityDeleteModal
          item={item}
          components={components}
          selectedEducationalistLabel={selectedEducationalistLabel}
          handleDownloadFile={handleDownloadFile}
          handleViewFileClick={handleViewFileClick}
          filesListArray={filesListMap}
        />
      )}
    </CustomActionPopoverComponent>
  );
};

export default UniversityActionPopOver;
