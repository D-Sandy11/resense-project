export interface IToolAttributes {
  // uid: string;
  // edu_level: string;
  // name: string;
  // dependency: "Independent" | "Dependent";
  // assessment_level?: "Internal" | "External";
  // co_attainment_applicability?: "Yes" | "No";
  // publish: "Yes" | "No";
  // end_exam_tool?: "Yes" | "No";
  // assessment_method?: string | string[];
  // dependent_tools?: string[];
  // org_uid?: string;
  // created_by?: string;
  // updated_by?: string;
  uid: string;
  edu_level: string;
  tool_name: string;
  tool_dependency: "independent" | "dependent";
  assessment_level?: "internal" | "external";
  co_attaint_applicability?: string;
  publish: "yes" | "no";
  end_exam_tool?: "yes" | "no";
  tool_assessment_method?: string | string[];
  choose_methods?: {
    tool: string;
  };
  dependent_tools?: object;
  is_active: boolean;
  is_deleteable: boolean;
}

export interface IApiToolResponse {
  data: IToolResponse[];
  message: string;
}

export interface IToolResponse {
  id: string;
  type: string;
  attributes: IToolAttributes;
}

export interface IToolColumns {
  key: string;
  title: string;
  dataIndex?: string[] | string;
  fixed?: "left" | "right" | boolean;
  sorter?:
    | boolean
    | CompareFn<IToolResponse>
    | { compare?: CompareFn<IToolResponse> | undefined; multiple?: number | undefined }
    | undefined;
  // sorter?: boolean;
  width?: number;
  checked?: boolean;
  filters?: { text: string; value: string }[];
  render?: unknown;
  // render?: (value: unknown, record: ICommonType, index: number) => ReactNode | RenderedCell<ICommonType>;
}

export interface IToolsActionPopoverContainer {
  item: IToolResponse;
}

export interface IParamsData {
  // edu_level: string;
  is_active: boolean;
}

export interface IToolsComponent {
  activeData?: IApiToolResponse.data | undefined;
  inactiveData?: IApiToolResponse.data | undefined;
}

export interface IActiveToolsComponent {
  data?: IApiToolResponse.data | undefined;
  isLoading: boolean;
}

export interface IInactiveToolsComponent {
  data?: IApiToolResponse.data | undefined;
}

export interface IActiveToolsContainer {
  data?: IApiToolResponse.data | undefined;
  title: string;
}
