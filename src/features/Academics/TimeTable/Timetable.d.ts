export interface IEducationalUnitResponse {
  success: boolean;
  data: {
    educational_unit_list: ISelctListProps[];
  };
  message: string;
}
