import React, { useEffect, useState } from "react";
import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";

import {
  bosMinorsQualificationTitlesActionList,
  generateUID,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";
import { AntdForm } from "@/core/AntdWrappers";
import {
  DELETE_BOS_MINORS_FORM,
  UPDATE_BOS_MINORS_FORM,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/constants";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import BOSMinorModalBody from "@/features/Academics/ProgramManagement/CurriculumScheme/BOSMinor/component/BOSMinorModalBody";
import {
  IBOSMinorsActionPopoverContainer,
  IPayloadBOSMinors,
  ITransformedBOSMinorPayload,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import {
  useDeleteBOSMinorMutation,
  useFetchBOSMinorQuery,
  useFetchBOSMinorsListQuery,
  useUpdateBOSMinorMutation,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/api";
import { skipToken } from "@reduxjs/toolkit/query";

const BOSMinorsActionPopoverContainer: React.FC<IBOSMinorsActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const [bosMinorsList, setBosMinorsList] = useState([
    { uid: generateUID(), bos_minor: "", bos_minor_code: "", minor_qualification_title: "" },
  ]);

  const [form] = AntdForm.useForm();
  const [deleteBOSMinor] = useDeleteBOSMinorMutation();
  const [updateBOSMinor] = useUpdateBOSMinorMutation();

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_BOS_MINORS_FORM : UPDATE_BOS_MINORS_FORM;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen((status) => !status);

  const { data: fetchBOSMinors } = useFetchBOSMinorsListQuery({ scheme_uid: item.attributes.scheme_uid });
  const { data: fetchBOSMinor, refetch: refetchBOSMinor } = useFetchBOSMinorQuery(
    isModalOpen ? { uid: item?.attributes?.uid || "" } : skipToken,
  );

  // to make sure that whenever the modal is open, data should be refetched
  useEffect(() => {
    if (isModalOpen) {
      refetchBOSMinor();
    }
  }, [isModalOpen, refetchBOSMinor]);

  const fetchBOSMinorsListData = fetchBOSMinors?.data?.bos_data_list;
  const fetchMinorsQualificationListData = fetchBOSMinors?.data?.minor_qual_title_list;

  // Fetch Single BOS Minors data
  const fetchSingleBOSMinor = fetchBOSMinor?.data?.attributes;

  // Handle form field changes for BOS Minors
  const handleFieldChange = (uid: string, field: keyof IPayloadBOSMinors, value: string) => {
    setBosMinorsList((prevList) => prevList.map((minor) => (minor.uid === uid ? { ...minor, [field]: value } : minor)));
  };

  const handleOnDelete = async () => {
    try {
      const response = await deleteBOSMinor(item.attributes.uid);
      const { data } = response;

      if (data?.success) {
        toggleModal();
        form.resetFields();
      }
    } catch (err) {
      console.error("Error deleting honors", err);
    }
  };

  const transformData = (values: IPayloadBOSMinors): ITransformedBOSMinorPayload => {
    const { scheme_uid, bos_uid, minor_type, ...rest } = values; // Extract base properties
    const bos_minor_entries: Array<{ name: string; code: string; minor_qual_title_uid: string }> = [];

    // Iterate over the remaining keys to extract minor details
    Object.keys(rest).forEach((key) => {
      if (key.startsWith("bos_minor_")) {
        const uniqueId = key.split("_")[2]; // Extract the unique identifier

        // Ensure uniqueId exists and is valid
        if (uniqueId) {
          const name = rest[`bos_minor_${uniqueId}`];
          const code = rest[`bos_minor_code_${uniqueId}`];
          const minor_qual_title_uid = rest[`minor_qualification_title_${uniqueId}`];

          // Push only if name, code, and minor_qual_title_uid are all defined
          if (name && code && minor_qual_title_uid) {
            bos_minor_entries.push({
              name,
              code,
              minor_qual_title_uid,
            });
          }
        }
      }
    });

    return {
      scheme_uid,
      bos_uid,
      minor_type,
      bos_minor: bos_minor_entries,
    };
  };

  const handleOnUpdate = async (values: IPayloadBOSMinors) => {
    try {
      const transformedData = transformData(values);
      const response = await updateBOSMinor({ uid: item.attributes.uid, bos_minor: transformedData });

      const { data } = response;
      if (data?.success) {
        toggleModal();
        form.resetFields();
      }
    } catch (err) {
      console.error("error updaing bos minors", err);
    }
  };

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      actionListArray={bosMinorsQualificationTitlesActionList(item.attributes.is_deleteable)}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={
        isDeleteAction
          ? "rs-org-modal rs-org-modal-sm scrollable-modal"
          : "rs-org-modal rs-org-modal-md scrollable-modal"
      }
    >
      <BOSMinorModalBody
        form={form}
        formName={formName}
        bosMinorsList={bosMinorsList}
        handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        isEditAction={isEditAction}
        isDeleteAction={isDeleteAction}
        handleFieldChange={handleFieldChange}
        bosMinorsListData={fetchBOSMinorsListData}
        minorsQualificationListData={fetchMinorsQualificationListData}
        initialValues={fetchSingleBOSMinor}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default BOSMinorsActionPopoverContainer;
