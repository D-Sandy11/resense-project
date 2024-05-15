import { IAdminColumn } from "@/features/Settings/Admins/admins";
import { IDepartmentColumn } from "@/features/Settings/Departments/department";

//type IListingData = IAdminColumn | IDepartmentColumn;
type IListingData = IDepartmentColumn;
type IItem = {
  attributes: IListingData;
};

//This function creates new array which will be used in table listing
export const modifyDataForListing = (listingData: { data: Array<IItem> }) =>
  listingData?.data?.map((element: IItem) => element.attributes);
