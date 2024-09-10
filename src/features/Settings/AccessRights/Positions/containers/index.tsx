/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import accessRightsPositionsApi, {
  useCreatePositionMutation,
  useGetPositionsListQuery,
  useReorderPositionsMutation,
} from "../api";
import { IPositionReorder } from "../Positions";
import PositionsComponent from "../components";
import { useDispatch } from "react-redux";
import { useFormik } from "formik";
import { positionsInitialValues } from "../utils";
import { positionsValidationSchema } from "../validations";
import { useCreateAccessRightsMutation } from "@/shared/AccessRightsTable/api";
import { AccessRight, formatAccessRightsToApiData } from "@/shared/AccessRightsTable/FormatAccessRights";

const Positions: React.FC = () => {
  const [data, setData] = useState<IPositionReorder[]>([]);

  const [isReordering, setIsReordering] = useState(false);

  const [reorderPositions] = useReorderPositionsMutation();

  const { data: positionsData } = useGetPositionsListQuery();

  const dispatch = useDispatch();

  // --------------------------------------------------------------------------

  // Modal

  const [isPositionsModalOpen, setIsPositionsModalOpen] = useState(false);
  const togglePositionsModal = () => {
    setIsPositionsModalOpen(!isPositionsModalOpen);
  };

  const handleOnModalCancel = () => {
    togglePositionsModal();
    formik.resetForm();
  };

  // --------------------------------------------------------------------------

  // Reorder

  useEffect(() => {
    const transformedData: IPositionReorder[] = positionsData?.data?.map((item: any) => ({
      key: item?.attributes?.uid,
      position: item?.attributes?.name,
      positionType: item?.attributes?.position_type,
      status: item?.attributes?.status,
    }));
    setData(transformedData);
  }, [positionsData?.data]);

  const toggleReordering = () => {
    setIsReordering(!isReordering);
  };

  const handleDoneButtonClick = async () => {
    if (data) {
      const uids = data.map((item) => item.key);
      const response = await reorderPositions({
        position: {
          uids: uids,
        },
      });

      const { data: responseData } = response;
      if (responseData?.success) {
        toggleReordering();
        dispatch(accessRightsPositionsApi.util.invalidateTags(["positionsList"]));
      }
    }
  };

  const handleReorderCancelButtonClick = () => {
    toggleReordering();
  };

  const handleReorderButtonClick = () => {
    toggleReordering();
  };

  const handleRowReorder = (reorderedData: IPositionReorder[]) => {
    setData(reorderedData);
  };

  // --------------------------------------------------------------------------

  // Access Rights

  const [accessRightsData, setAccessRightsData] = useState<AccessRight[]>([]);

  const getAccessRightsData = (data: any) => {
    console.log("getAccessRightsData", data);
    setAccessRightsData(data);
  };

  const [createPosition] = useCreatePositionMutation();
  const [createAccessRights] = useCreateAccessRightsMutation();

  const handleCreatePosition = async () => {
    const positionsData = {
      position: {
        name: formik.values.positionName,
        position_type: formik.values.positionType,
      },
    };

    const response = await createPosition(positionsData.position);

    if (response?.data?.success) {
      const accessRightsApiData = formatAccessRightsToApiData(
        accessRightsData,
        response.data?.data?.attributes.uid,
        "Position",
      );
      if (accessRightsApiData?.access_rights) {
        const updatedAccessRightsApiData = {
          ...accessRightsApiData,
          access_rights: accessRightsApiData.access_rights.map((record: any) => ({
            ...record,
            uid: null, // Set the uid field to null for each record
          })),
        };
        const updateAccessRightsResponse = await createAccessRights(updatedAccessRightsApiData);

        if (updateAccessRightsResponse?.data?.success) {
          setIsPositionsModalOpen(!isPositionsModalOpen);
          formik.resetForm();
          dispatch(accessRightsPositionsApi.util.invalidateTags(["positionsList"]));
        }
      }
    }
  };

  const formik = useFormik<any>({
    initialValues: positionsInitialValues,
    validationSchema: positionsValidationSchema,
    onSubmit: handleCreatePosition,
  });

  return (
    <>
      <PositionsComponent
        handleDoneButtonClick={handleDoneButtonClick}
        handleReorderCancelButtonClick={handleReorderCancelButtonClick}
        handleReorderButtonClick={handleReorderButtonClick}
        handleCreatePosition={handleCreatePosition}
        handleRowReorder={handleRowReorder}
        isReordering={isReordering}
        data={data}
        formik={formik}
        getAccessRightsData={getAccessRightsData}
        handleOnModalCancel={handleOnModalCancel}
        isPositionsModalOpen={isPositionsModalOpen}
        togglePositionsModal={togglePositionsModal}
      />
    </>
  );
};

export default Positions;
