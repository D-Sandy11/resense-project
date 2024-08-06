/* eslint-disable @typescript-eslint/no-explicit-any */

import { FormInstance } from "antd";

export interface IProgramStructure {
  uid?: string | undefined;
  name: string;
  duration: string;
  no_of_classes: string;
  academic_pattern: string;
  academic_exam_pattern: string;
  additional_internship_required: string | boolean;
  additional_internship_duration: string;
  apply_promotion_algo: string | boolean;
  internship_no_of_credits: string;
  term_type?: ITermTypeData[];
  ae_pattern?: IClassDetailData[];
  class_details?: IClassDetailData[] | undefined;
}

export interface IProgramStructureItem {
  attributes: IProgramStructure;
}

interface IEditableCell {
  title: { props: { value: string } };
  editable: boolean;
  dataIndex: string;
  record: Item;
  handleSave: (record: Item, finalExamConductionNA?: boolean) => void;
  selectOptions: any;
  academicAndExamPattern: string;
  academicPattern: string;
}

interface IEditableRow {
  index: number;
}

type IComponents = {
  body: {
    row: FunctionComponent<IEditableRow>;
    cell: FunctionComponent<IEditableCell>;
  };
};

type ICreateContext = FormInstance<any> | null;

//class detail table's data
interface IClassDetailData {
  key?: string | number | undefined;
  uid: string | number;
  class_name: string;
  class_duration: string | number;
  no_of_academic_terms: string | number;
  final_exam_applicable: string;
  final_exam_conduction: string;
}

interface ITermTypeData {
  term_item: string;
}

interface IClassColumns {
  title: string | ReactElement;
  dataIndex: string;
  key: string;
  editable?: boolean;
  width?: string;
}

interface IProgramColumns {
  title: string;
  dataIndex?: string | Array<string>;
  key: string;
  render?: any;
  fixed?: FixedType | undefined;
}

//-----------------------------------------------API Request and responses-----------------------------------

//create program structure
interface ICreateProgramStructureRequest {
  program_structure: IProgramStructure;
  academic_exam_pattern: IClassDetailData[] | undefined;
}
interface ICreateProgramStructureResponse {
  success: boolean;
  data: IProgramStructure;
  message: string;
}

//update program structure

interface IUpdateProgramStructureRequest {
  uid: string | undefined;
  params: {
    program_structure: IProgramStructure;
    academic_exam_pattern: IClassDetailData[] | undefined;
  };
}
interface IUpdatesProgramStructureResponse {
  success: boolean;
  data: IProgramStructure;
  message: string;
}

//delete program structure
interface IDeleteProgramStructureResponse {
  success: boolean;
  data: IProgramStructure;
  message: string;
}

//validate program name

interface IValidateProgramNameRequest {
  program_structure: {
    name: string;
  };
}
interface IValidateProgramNameResponse {
  success: boolean;
  data: string;
  message: string;
}

//Fetch program structure
interface IFetchProgramStructurRequest {
  uid: string | undefined;
}

interface IFetchProgramStructurResponse {
  success: boolean;
  data: { attributes: IProgramStructure };
  message: string;
}

//fetch program structure constant

interface IFetchProgramStructurConstantRequest {
  value: string[];
}
