import { RootState } from "@/redux/store";
import { useAppSelector } from "@/redux/reduxHooks";

// Define the selector for systemConstantsData
const useSystemConstantsData = () => {
  return useAppSelector((state: RootState) => state.systemConstants.systemConstantsData);
};

export default useSystemConstantsData;
