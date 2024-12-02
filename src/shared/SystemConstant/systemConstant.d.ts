export interface ISystemConstantsData {
  edu_levels?: Record<string, string>;
  sub_faculties?: Record<string, string>;
  affiliation_types?: Record<string, string>;
  academic_patterns?: Record<string, string>;
  academic_terms?: Record<string, string[]>;
  program_types?: Record<string, string>;
  term_display_pref?: Record<string, string>;
  program_durations?: number[];
  program_classes?: Record<string, string>;
  academic_exam_patterns?: Record<string, string>;
  additional_mandatory_internship_durations?: number[];
  no_of_classes?: number[];
  final_exam_conductions?: Record<string, string>;
  class_durations?: number[];
  employee_types?: Record<string, string>;
  employment_status?: Record<string, string>;
  appointment_subtypes?: Record<string, string>;
  employee_display_name_format?: Record<string, string>;
  custom_academic_exam_pattern?: number[];
  question_types?: Record<string, string>;
}

export interface ISystemConstantApiResponse {
  success: boolean;
  data: ISystemConstantsData;
  message: string;
}
