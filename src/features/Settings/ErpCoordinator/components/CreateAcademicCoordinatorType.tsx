// import React, { useState, useEffect } from "react";
// import { Button, Input, Typography } from "antd";
// import AccessRightsTable from "./AccessRightsTable";

// const { Title } = Typography;

// interface CoordinatorTypeFormProps {
//   type: "create" | "edit";
//   initialValue?: string;
//   //   onSave: (value: string) => void;
//   //   onCancel: () => void;
// }

// const CreateCoordinatorTypeForm: React.FC<CoordinatorTypeFormProps> = ({ type, initialValue = "" }) => {
//   const [coordinatorType, setCoordinatorType] = useState(initialValue);
//   const [isDirty, setIsDirty] = useState(false);

//   useEffect(() => {
//     setCoordinatorType(initialValue);
//   }, [initialValue]);

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setCoordinatorType(e.target.value);
//     setIsDirty(e.target.value !== initialValue);
//   };

//   const onCancel = () => {
//     console.log("on cancel");
//   };

//   const handleSave = () => {
//     // onSave(coordinatorType);
//   };

//   return (
//     <div style={{ display: "flex", flexDirection: "column" }}>
//       <Title level={2}>
//         {type === "create" ? "Create Academic Coordinator Type" : "Edit Academic Coordinator Type"}
//       </Title>
//       <Input value={coordinatorType} onChange={handleInputChange} placeholder="Coordinator Type" />
//       <AccessRightsTable />
//       <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem" }}>
//         {type === "create" ? (
//           <Button type="primary" onClick={handleSave} disabled={!isDirty}>
//             Create
//           </Button>
//         ) : (
//           <Button type="primary" onClick={handleSave} disabled={!isDirty}>
//             Save
//           </Button>
//         )}
//         <Button onClick={onCancel}>Cancel</Button>
//       </div>
//     </div>
//   );
// };

// export default CreateCoordinatorTypeForm;

// import React, { useState, useEffect } from "react";
// import { Button, Input, Typography, Form } from "antd";
// // import AccessRightsTable from "@/shared/AccessRightsTable/AccessRightsTable";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import translator from "@/i18n/translator";
// // import AccessRightsTableWithModules from "@/shared/AccessRightsTable/AccessRightsTableWithModulesv1";
// import { AntdCol, AntdRow } from "@/core/AntdWrappers";

// const { Title } = Typography;

// interface CoordinatorTypeFormProps {
//   type: "create" | "edit";
//   initialValue?: string;
// }

// const CreateCoordinatorTypeForm: React.FC<CoordinatorTypeFormProps> = ({ type, initialValue = "" }) => {
//   const formik = useFormik({
//     initialValues: {
//       coordinatorType: initialValue,
//       description: "",
//     },
//     validationSchema: Yup.object().shape({
//       coordinatorType: Yup.string().required("Coordinator Type is required"),
//       description: Yup.string().max(100, "Description must be at most 100 characters"),
//     }),
//     onSubmit: (values) => {
//       // Handle form submission
//       console.log(values);
//     },
//   });

//   useEffect(() => {
//     formik.setValues({
//       coordinatorType: initialValue,
//       description: "",
//     });
//   }, [initialValue]);

//   const onCancel = () => {
//     console.log("on cancel");
//   };

//   return (
//     <Form layout="vertical" onFinish={formik.handleSubmit}>
//       {/* <Title level={2}>
//         {type === "create" ? "Create Academic Coordinator Type" : "Edit Academic Coordinator Type"}
//       </Title> */}
//       {/* TODO: add row col */}
//       <AntdRow>
//         <AntdCol span={6}>
//           <Form.Item
//             label="Coordinator Type*"
//             validateStatus={formik.touched.coordinatorType && formik.errors.coordinatorType ? "error" : ""}
//             help={
//               formik.touched.coordinatorType && formik.errors.coordinatorType ? translator(formik.errors.email) : ""
//             }

//             // help={formik.errors.coordinatorType}
//           >
//             <Input
//               name="coordinatorType"
//               value={formik.values.coordinatorType}
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//               placeholder="Coordinator Type"
//             />
//           </Form.Item>
//         </AntdCol>
//       </AntdRow>
//       <AntdRow>
//         <AntdCol span={6}>
//           <Form.Item
//             label="Coordinator Type Description*"
//             validateStatus={formik.touched.description && formik.errors.description ? "error" : ""}
//             help={formik.touched.description && formik.errors.description ? translator(formik.errors.email) : ""}
//           >
//             <Input.TextArea
//               name="description"
//               value={formik.values.description}
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//               placeholder="Coordinator Type Description"
//               maxLength={100}
//             />
//           </Form.Item>
//         </AntdCol>
//       </AntdRow>
//       {/* <AccessRightsTable /> */}
//       {/* <AccessRightsTableWithModules /> */}
//       <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem" }}>
//         <Button
//           type="primary"
//           htmlType="submit"
//           disabled={
//             !formik.dirty || formik.isSubmitting || !!formik.errors.coordinatorType || !!formik.errors.description
//           }
//         >
//           {type === "create" ? "Create" : "Save"}
//         </Button>
//         <Button onClick={onCancel}>Cancel</Button>
//       </div>
//     </Form>
//   );
// };

// export default CreateCoordinatorTypeForm;
