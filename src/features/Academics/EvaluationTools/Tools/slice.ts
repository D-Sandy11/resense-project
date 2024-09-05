import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ToolsState {
  isModalOpen?: boolean;
  selectedEduLevel?: string | undefined;
  selectedEduLevelLabel?: string | undefined;
  dependencyType?: string;
  toolAssessmentMethod?: string | string[] | undefined;
  dependentTools?: Array<{ uid: string; toolName: string }>;
  chooseMethods?: string[] | Record<string, string>;
}

const initialState: ToolsState = {
  isModalOpen: false,
  selectedEduLevel: undefined,
  selectedEduLevelLabel: undefined,
  dependencyType: undefined,
  toolAssessmentMethod: undefined,
  dependentTools: [{ uid: "", toolName: "" }], // Start with one empty object by default
  chooseMethods: [],
};

const toolsSlice = createSlice({
  name: "tools",
  initialState,
  reducers: {
    toggleModalOpen(state) {
      state.isModalOpen = !state.isModalOpen;
    },
    setSelectedEduLevel(state, action: PayloadAction<string | undefined>) {
      state.selectedEduLevel = action.payload;
    },
    setSelectedEduLevelLabel(state, action: PayloadAction<string | undefined>) {
      state.selectedEduLevelLabel = action.payload;
    },
    setDependencyType(state, action: PayloadAction<string | undefined>) {
      state.dependencyType = action.payload;
    },
    setToolAssessmentMethod(state, action: PayloadAction<string | undefined>) {
      state.toolAssessmentMethod = action.payload;
    },
    setDependentTools(state, action: PayloadAction<Array<{ uid: string; toolName: string }>>) {
      state.dependentTools = action.payload;
    },
    addDependentTool(state) {
      state.dependentTools.push({ uid: "", toolName: "" });
    },
    removeDependentTool(state, action: PayloadAction<string>) {
      state.dependentTools = state.dependentTools.filter((tool) => tool.uid !== action.payload);
    },
    setChooseMethods(state, action: PayloadAction<string[] | Record<string, string>>) {
      state.chooseMethods = action.payload;
    },
    resetState(state) {
      // console.log("modal open ahe?", state.isModalOpen);
      state.isModalOpen = false;
      // console.log("modal open ahe?", state.isModalOpen);

      // state.selectedEduLevel = undefined;
      // state.selectedEduLevelLabel = undefined;
      // console.log("dep type ahe?", state.dependencyType);
      state.dependencyType = "";
      // console.log("dep type ahe?", state.dependencyType);

      // state.toolAssessmentMethod = undefined;
      state.dependentTools = [{ uid: "", toolName: "" }];
      state.chooseMethods = [];
    },
  },
});

// Export the actions
export const {
  toggleModalOpen,
  setSelectedEduLevel,
  setSelectedEduLevelLabel,
  setDependencyType,
  setToolAssessmentMethod,
  setDependentTools,
  addDependentTool,
  removeDependentTool,
  setChooseMethods,
  resetState,
} = toolsSlice.actions;

// Export the reducer
export const toolsReducer = toolsSlice.reducer;
