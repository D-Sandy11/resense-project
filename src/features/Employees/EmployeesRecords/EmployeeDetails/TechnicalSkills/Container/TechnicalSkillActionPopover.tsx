import React, { useEffect, useState } from "react";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { AntdFlex, AntdForm, AntdRow, AntdUpload, UploadChangeParam, UploadFile } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import employeeBasicDetailsApi, {
  useCreateTechnicalSkillMutation,
  useDeleteTechnicalSkillMutation,
  useFetchTechnicalSkillQuery,
  useUpdateTechnicalSkillMutation,
} from "../../api";
import { programActionList } from "../utils";
import { DELETE, EDIT, FREEZE, VERIFY } from "../constants";
import { useAppDispatch, useAppSelector } from "@/redux/reduxHooks";
import { RootState } from "@/redux/store";
import { IDocumentsPathArray } from "@/features/Settings/ErpCoordinator/containers/ErpCoordinatorListing";
import { s3ClientSingleton } from "@/shared/DigitalOceanDocsUtils/Containers/S3Client";
import { SCHEMA_NAMES } from "@/shared/DigitalOceanDocsUtils/constants";
import {
  useDeleteDocumentsMutation,
  useLazyListDocumentsQuery,
  useUploadDocumentMutation,
} from "@/shared/DigitalOceanDocsUtils/api";

import { skipToken } from "@reduxjs/toolkit/query";
import TechnicalSkillModal from "../Component/TechnicalSkillModal";
import NewCustomModal from "@/shared/NewCustomModal";
import { ITechnicalSkillDetails, ITechnicalSkillFormData } from "../../EmployeeDetails";
import { useParams } from "react-router-dom";
import { LOCK_ICON } from "@/assets/component-icons";
import { ITechnicalSkillComponent, IVerifyOrFreeze } from "../TechnicalSkill";

const TechnicalSkillActionPopOver: React.FC<ITechnicalSkillComponent> = ({
  item,
  isCreateTechnicalSkill,
  openTechnicalSkillModal,
}) => {
  const { uid: employee_uid } = useParams<{ uid: string }>();
  const dispatch = useAppDispatch();
  const {
    data: { attributes },
  } = useAppSelector((state: RootState) => state.login);

  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [image, setImageList] = useState<{ uid: string; url: string }>({ uid: "", url: "" });

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;
  const isVerifyAction = selectedAction === VERIFY;
  const isFreezeAction = selectedAction === FREEZE;

  const formName = isDeleteAction ? "Delete Technical Skill" : "Update Technical Skill";

  const [updateTechnicalSkillMutation] = useUpdateTechnicalSkillMutation();
  const [deleteTechnicalSkillMutation] = useDeleteTechnicalSkillMutation();

  const { data, refetch } = useFetchTechnicalSkillQuery(
    isModalOpen && item?.attributes?.uid ? { uid: item.attributes.uid } : skipToken,
  );

  const initialValues = data?.data?.attributes;
  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (initialValues && initialValues.uid && (isDeleteAction || isEditAction)) {
      form.setFieldsValue(initialValues);
      getDocumentsList(initialValues.uid);
    }
  }, [initialValues, form, isDeleteAction, isEditAction]);

  // Create form start
  const [createTechnicalSkill] = useCreateTechnicalSkillMutation();

  const handleOnCreateSubmit = async (values: ITechnicalSkillDetails) => {
    const payload = {
      description: values.description,
      name: values.name,
      level: values.level,
      employee_uid: employee_uid,
    };
    const { data: response } = await createTechnicalSkill(payload);
    if (response?.success) {
      if (!values.document) {
        openTechnicalSkillModal && openTechnicalSkillModal(false);
        form.resetFields();
      }
      const uid = response.data.attributes.uid;
      handleUploadDocument(uid);
      form.resetFields();
    }
  };
  // create form end

  const [documentsListTrigger] = useLazyListDocumentsQuery();

  const getDocumentsList = async (uid: string) => {
    const response = await documentsListTrigger({
      org_uid: attributes.org_uid,
      resourceable_type: SCHEMA_NAMES.TECHNICAL_SKILL,
      resourceable_id: uid,
    });

    if (response?.data?.success && response?.data?.data?.[0]) {
      const image = response?.data?.data?.[0]?.attributes;
      setImageList({ uid: image.uid, url: image.url });

      const data = [
        {
          ...response?.data?.data[0].attributes,
          name: response?.data?.data[0].attributes?.file_name || "",
        },
      ];
      form.setFieldValue("document", data);
    }
  };

  const handleOnDelete = async () => {
    if (!item?.attributes?.uid) {
      return; // return if item or item.attributes.uid is undefined
    }
    const response = await deleteTechnicalSkillMutation({ uid: item.attributes.uid });
    const { data } = response;

    if (data?.success) {
      toggleModal();
    }
  };

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  useEffect(() => {
    if (isModalOpen) {
      refetch();
    }
  }, [isModalOpen]);

  const onFinish = (values: ITechnicalSkillFormData) => {
    if (isDeleteAction) {
      return handleOnDelete();
    }
    if (isEditAction) {
      return handleOnUpdate(values);
    }
    if (isVerifyAction && item) {
      return handleVerityOrFreezeSkill({ is_verified: !item.attributes.is_verified });
    }
    if (isFreezeAction && item) {
      return handleVerityOrFreezeSkill({ is_freeze: !item.attributes.is_freeze });
    } else {
      handleOnCreateSubmit(values);
    }
  };

  const handleVerityOrFreezeSkill = async (values: IVerifyOrFreeze) => {
    if (!item?.attributes?.uid) {
      return; // return if item or item.attributes.uid is undefined
    }
    const response = await updateTechnicalSkillMutation({
      uid: item.attributes.uid,
      data: values,
    });
    const { data } = response;
    if (data?.success) {
      toggleModal();
    }
  };

  //Upload document mutation
  const [uploadDocument] = useUploadDocumentMutation();
  const [deleteDocuments] = useDeleteDocumentsMutation();

  const handleOnUpdate = async (values: ITechnicalSkillFormData) => {
    if (!item?.attributes?.uid) {
      return; // return if item or item.attributes.uid is undefined
    }
    const response = await updateTechnicalSkillMutation({
      uid: item.attributes.uid,
      data: values,
    });
    const { data } = response;

    if (data?.success) {
      if (isEditAction) {
        if (!values.document) {
          //if no document then close the modal
          toggleModal();
        } else {
          const { uid } = data.data.attributes;
          handleUploadDocument(uid);
        }
      } else {
        toggleModal();
      }
    }
  };

  const handleUploadDocument = async (uid: string) => {
    try {
      // Retrieve the file from the form
      const { document } = form.getFieldsValue();
      if (!document) {
        return;
      }

      // Upload the file to Digital Ocean
      await uploadDocumentToDigitalOcean(uid || "", document[0]);
    } catch (error) {
      console.error("Error in form submission:", error);
      // dispatch(setNotification({ type: ERROR, message: translator("documents.uploadFailed") }));
    }
  };

  //To handle the document upload to the digital ocean
  const uploadDocumentToDigitalOcean = async (uid: string, file: File) => {
    const documentsPathArray: IDocumentsPathArray[] = [];

    try {
      // Delete existing profile photo first
      if (!isCreateTechnicalSkill) {
        await deleteExistingProfilePhoto();
      }

      const filePath = `${s3ClientSingleton.bucketName}/${attributes?.org_uid}/${SCHEMA_NAMES.TECHNICAL_SKILL}/${uid}/${file.name}`;
      documentsPathArray.push({ documentName: file.name, documentPath: filePath });

      const result = await s3ClientSingleton.uploadFile(filePath, file);

      if (result) {
        uploadFileApiCall(documentsPathArray, uid);
      }
    } catch (error) {
      console.error("File upload failed:", error);
      // dispatch(setNotification({ type: ERROR, message: translator("documents.uploadFailed") }));
    }
  };

  // Function to delete existing profile photo
  const deleteExistingProfilePhoto = async () => {
    if (image?.uid) {
      try {
        if (image) {
          const result = await deleteDocuments(image.uid);

          // Also delete from Digital Ocean
          if (result) {
            await s3ClientSingleton.deleteFile(image.url);
          }
        }
      } catch (error) {
        console.error("Error deleting existing profile photo:", error);
      }
    }
  };

  //To upoload the document to the digital ocean
  const uploadFileApiCall = async (documentsArray: IDocumentsPathArray[], uid: string) => {
    try {
      const documentsRequestArray = documentsArray?.map((doc) => ({
        file_name: doc.documentName,
        url: doc.documentPath,
        resourceable_id: uid,
        resourceable_type: "TechnicalSkill",
        org_uid: attributes?.org_uid,
      }));

      const saveDocUrlsToBackendRequestParams = {
        documents: documentsRequestArray,
      };

      const response = await uploadDocument(saveDocUrlsToBackendRequestParams);

      if (response?.data) {
        dispatch(employeeBasicDetailsApi.util.invalidateTags(["TECHNICAL_SKILLS"]));
        toggleModal();
        openTechnicalSkillModal && openTechnicalSkillModal(false);
        // dispatch(setNotification({ type: SUCCESS, message: translator("documents.documentsUploadSuccess") }));
      }
    } catch (error) {
      // TODO: add console.error everywhere
      console.log("Error while multiple files api call", error);
    }
  };

  const onFileChange = (info: UploadChangeParam<UploadFile<File>>) => {
    const { file } = info;

    // Update the single image field in the form
    if (file.status === "done") {
      form.setFieldsValue({ document: file.originFileObj });
    } else if (file.status === "removed") {
      form.setFieldsValue({ document: null });
    }
  };

  const beforeUpload = (file: File) => {
    const maxSizeMB = 5;
    const maxSizeBytes = maxSizeMB * 1024 * 1024;

    if (file.size > maxSizeBytes) {
      alert(`${file.name} exceeds the maximum size of ${maxSizeMB} MB.`);
      return AntdUpload.LIST_IGNORE;
    }
    return false; // Prevent auto-upload
  };

  return (
    <>
      {!isCreateTechnicalSkill ? (
        <AntdFlex>
          <NewCustomActionPopoverComponent
            formName={formName}
            form={form}
            actionListArray={programActionList({
              isVerified: item?.attributes?.is_verified || false,
              isFreeze: item?.attributes?.is_freeze || false,
            })}
            isOpen={isOpen}
            selectedAction={selectedAction}
            togglePopoverOpen={togglePopoverOpen}
            setSelectedAction={setSelectedAction}
            width={700}
            isModalOpen={isModalOpen}
            toggleModal={toggleModal}
            className={isEditAction ? "rs-org-modal rs-org-modal-md" : "rs-org-modal rs-org-modal-sm"}
          >
            <TechnicalSkillModal
              form={form}
              handleFormSubmit={onFinish}
              isFreezeAction={isFreezeAction}
              isVerifyAction={isVerifyAction}
              isDeleteAction={isDeleteAction}
              isEditAction={isEditAction}
              formName={formName}
              title={"technicalSkillForm"}
              onFileChange={onFileChange}
              beforeUpload={beforeUpload}
              initialValues={initialValues}
            />
          </NewCustomActionPopoverComponent>
          <AntdRow className="ml-0.5">{item?.attributes.is_freeze && <LOCK_ICON />}</AntdRow>
        </AntdFlex>
      ) : (
        <NewCustomModal
          form={form}
          formName={"Hello"}
          isOpen={isCreateTechnicalSkill}
          closable={false}
          footer={null}
          title={translator("Add Skill/Technology")}
          primaryButtonText={translator("employeeMasters.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={() => openTechnicalSkillModal && openTechnicalSkillModal(false)}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <TechnicalSkillModal
            form={form}
            formName={"Hello"}
            title={translator("Add Skill/Technology")}
            handleFormSubmit={onFinish}
            isEditAction={true}
            onFileChange={onFileChange}
            beforeUpload={beforeUpload}
          />
        </NewCustomModal>
      )}
    </>
  );
};

export default TechnicalSkillActionPopOver;
