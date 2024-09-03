/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

import {
  Context,
  Bold,
  Italic,
  ContextWatchdog,
  Heading,
  Image,
  Link,
  Underline,
  InlineEditor,
  BalloonEditor,
  DecoupledEditor,
  ClassicEditor,
  BlockQuote,
  Autoformat,
  CKFinderUploadAdapter,
  CKFinder,
  Base64UploadAdapter,
  Essentials,
  ImageCaption,
  ImageResize,
  ImageStyle,
  ImageToolbar,
  ImageUpload,
  Indent,
  IndentBlock,
  List,
  MediaEmbed,
  Mention,
  Paragraph,
  PasteFromOffice,
  PictureEditing,
  Table,
  TableColumnResize,
  TableToolbar,
  TextTransformation,
} from "ckeditor5";
import { CKEditor, CKEditorContext } from "@ckeditor/ckeditor5-react";

import "ckeditor5/ckeditor5.css";
import "./style.scss";

// Define TypeScript Props Interface
interface CustomCkEditorProps {
  editorType?: "Classic" | "Inline" | "Balloon" | "Decoupled";
  data?: string;
  onChange?: (content: string) => void;
  toolbar?: string[];
  plugins?: Array<typeof Plugin>;
  additionalConfig?: Partial<{
    toolbar: string[];
    plugins: Array<typeof Plugin>;
  }>;
}

// Custom Component for CKEditor
const CustomCkEditor: React.FC<CustomCkEditorProps> = ({
  editorType = "Classic", // Default to ClassicEditor
  data = "",
  onChange,
  toolbar = ["bold", "italic", "underline", "link"], // Default toolbar
  plugins = [
    Autoformat,
    BlockQuote,
    Bold,
    CKFinder,
    CKFinderUploadAdapter,
    Essentials,
    Heading,
    Image, // Ensure Image plugin is loaded
    ImageCaption,
    ImageResize,
    ImageStyle,
    ImageToolbar,
    ImageUpload,
    Base64UploadAdapter,
    Indent,
    IndentBlock,
    Italic,
    Link,
    List,
    MediaEmbed,
    Mention,
    Paragraph,
    PasteFromOffice,
    PictureEditing,
    Table,
    TableColumnResize,
    TableToolbar,
    TextTransformation,
    Underline,
  ], // Default plugins
  additionalConfig = {}, // Additional configuration
}) => {
  // Dynamic Editor Selection
  const getEditor = () => {
    switch (editorType) {
      case "Inline":
        return InlineEditor;
      case "Balloon":
        return BalloonEditor;
      case "Decoupled":
        return DecoupledEditor;
      default:
        return ClassicEditor;
    }
  };

  const editorClassName = editorType === "Inline" ? "inline-editor" : "default-editor";
  const Editor = getEditor();

  return (
    <div className={editorClassName}>
      <CKEditorContext context={Context} contextWatchdog={ContextWatchdog}>
        <CKEditor
          editor={Editor as any} // Type assertion to bypass type issues
          data={data}
          config={{
            toolbar,
            plugins,
            ...additionalConfig, // Allow additional configuration to be passed
          }}
          onChange={(event, editor) => {
            const content = editor.getData();
            if (onChange) onChange(content);
            console.log(event);
          }}
        />
      </CKEditorContext>
    </div>
  );
};

export default CustomCkEditor;
