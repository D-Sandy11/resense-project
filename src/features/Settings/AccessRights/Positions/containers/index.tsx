import React, { useEffect, useState } from "react";
import accessRightsPositionsApi, { useGetPositionsListQuery, useReorderPositionsMutation } from "../api";
import { IPositionReorder } from "../Positions";
import PositionsComponent from "../components";
import { useDispatch } from "react-redux";

// this initial data maybe hardcoded in ui or coming from backend through api
// const initialData: IPositionReorder[] = [
//   { key: "1", designation: "Director" },
//   { key: "2", designation: "Principal" },
//   { key: "3", designation: "Professor" },
// ];

const Positions: React.FC = () => {
  const [data, setData] = useState<IPositionReorder[]>([]);

  const [isReordering, setIsReordering] = useState(false);
  // const [reload, setReload] = useState(false);

  const [reorderPositions] = useReorderPositionsMutation();

  const { data: positionsData } = useGetPositionsListQuery();

  const dispatch = useDispatch();

  // useEffect(() => {
  //   if (positionsData?.data) {
  //     debugger;
  //     setData(positionsData.data);
  //   }
  // }, [positionsData]);

  useEffect(() => {
    const transformedData: IPositionReorder[] = positionsData?.data.map((item: any) => ({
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
    debugger;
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

  const handleCancelButtonClick = () => {
    // setIsReordering(false);
    toggleReordering();
    // setReload((prev) => !prev);
  };

  const handleReorderButtonClick = () => {
    toggleReordering();
  };

  const handleRowReorder = (reorderedData: IPositionReorder[]) => {
    // here we'll get our table data in reorderedData variable
    setData(reorderedData);
  };

  return (
    <>
      <PositionsComponent
        handleDoneButtonClick={handleDoneButtonClick}
        handleCancelButtonClick={handleCancelButtonClick}
        handleReorderButtonClick={handleReorderButtonClick}
        handleRowReorder={handleRowReorder}
        isReordering={isReordering}
        data={data}
      />
    </>
  );
};

export default Positions;
