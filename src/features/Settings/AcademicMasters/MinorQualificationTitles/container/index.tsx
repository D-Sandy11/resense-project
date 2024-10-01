import React, { useState } from "react";

import { AntdForm } from "@/core/AntdWrappers";

import MinorQualificationTitleBody from "@/features/Settings/AcademicMasters/MinorQualificationTitles/component";

import minorQualificationTitlesApi, {
  useFetchMinorQualificationTitlesQuery,
  useCreateMinorQualificationTitlesMutation,
} from "@/features/Settings/AcademicMasters/MinorQualificationTitles/api";

import { generateUID } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";

import { IErrorResponse } from "@/features/Settings/settings";
import { IFormValues } from "@/features/Settings/AcademicMasters/MinorQualificationTitles/MinorQualificationTitles";
import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import { useAppDispatch } from "@/redux/reduxHooks";

const { MINOR_QUAL_LIST, MINOR_QUAL } = API_TAG_TYPES;

const MinorQualificationTitles: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = AntdForm.useForm();

  // State to manage qualifications
  const [qualificationList, setQualificationList] = useState([{ uid: generateUID(), title: "" }]);
  const [createMinorQualificationTitle] = useCreateMinorQualificationTitlesMutation();

  const dispatch = useAppDispatch();
  const toggleModalOpen = () => setIsModalOpen(!isModalOpen);

  const { data } = useFetchMinorQualificationTitlesQuery();
  const minorQualificationTitles = data?.data;

  // Add new qualification
  const handleAddQualification = () => {
    const newQualification = { uid: generateUID(), title: "" }; // Generate UID using Date.now()
    setQualificationList((prevList) => [...prevList, newQualification]);
  };

  const handleOnCancel = () => {
    toggleModalOpen();
    form.resetFields();
    setQualificationList([{ uid: generateUID(), title: "" }]);
  };

  const transformFormDataForApi = (formValues: IFormValues) => {
    const titles = Object.keys(formValues)
      .filter((key) => key.startsWith("qualification_title_")) // Only the keys starting with "qualification_title_"
      .map((key) => ({ title: formValues[key] })); // Map to an array of objects with 'title' key

    return {
      minor_qualification_title: {
        minor_qualification_titles: titles, // Assign the array of title objects
      },
    };
  };

  const handleOnCreateSubmit = async (values: IFormValues) => {
    const payload = transformFormDataForApi(values);

    const response = await createMinorQualificationTitle(payload);
    if (response?.data?.success) {
      toggleModalOpen();
      form.resetFields();
      setQualificationList([{ uid: generateUID(), title: "" }]);
      dispatch(minorQualificationTitlesApi.util.invalidateTags([MINOR_QUAL]));
      dispatch(minorQualificationTitlesApi.util.invalidateTags([MINOR_QUAL_LIST]));
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  // Edit qualification by uid
  const handleEditQualification = (uid: string, updatedFields: { title?: string }) => {
    setQualificationList((prevList) =>
      prevList.map((qualification) =>
        qualification.uid === uid ? { ...qualification, ...updatedFields } : qualification,
      ),
    );
  };

  // Remove qualification by uid
  const handleRemoveQualification = (uid: string) => {
    setQualificationList((prevList) => prevList.filter((qualification) => qualification.uid !== uid));
  };

  return (
    <MinorQualificationTitleBody
      toggleModalOpen={toggleModalOpen}
      form={form}
      isModalOpen={isModalOpen}
      handleOnCancel={handleOnCancel}
      qualificationList={qualificationList}
      handleFormSubmit={handleOnCreateSubmit}
      handleAddQualification={handleAddQualification}
      handleEditQualification={handleEditQualification}
      handleRemoveQualification={handleRemoveQualification}
      minorQualificationTitles={minorQualificationTitles || []}
    />
  );
};

export default MinorQualificationTitles;
