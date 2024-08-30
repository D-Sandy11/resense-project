export interface IModuleData {
  key: string;
  title: string;
  isParent: boolean;
  childModules?: IModuleData[];
  read: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
  verify: boolean;
  freeze: boolean;
  unfreeze: boolean;
  administrativeAccess: boolean;
}
