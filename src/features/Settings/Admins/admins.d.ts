interface IModalConfig {
  [key: string]: {
    title: string;
    primaryButtonText: string;
    primaryButtonType: "Primary" | "danger";
  };
}

export interface IAdminColumn {
  key: string;
  name: string;
  name_blunode: string;
  email: string;
  contact_no: string;
  status: string;
}
