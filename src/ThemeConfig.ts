export const themeConfig = {
  // refer below link for more clarity and easy customizations
  // https://ant.design/theme-editor#Color
  token: {
    fontFamily: "'Noto Sans', sans-serif",
    colorText: "#20293A",
    secondaryGrey: "#97A3B6",
  },
  components: {
    // add component level Tokens here alognwith your component name first
    Typography: {
      titleMarginBottom: 0,
      titleMarginTop: 0,
    },
    Button: {
      colorPrimary: "#205CD1",
      primaryColor: "#ffffff",
      primaryShadow: "none",
      colorPrimaryHover: "#3F91F7",
      colorText: "#20293A",
      paddingBlock: 4,
      paddingInline: 16,
      borderRadius: 8,
      fontSize: 12,
      fontWeight: 500,
      defaultBg: "#EEEEEE",
      defaultBorderColor: "#DBDBDB",
      colorError: "#F5222D",
      algorithm: true, // Enable algorithm
    },
    Table: {
      headerBg: "#FAFAFA",
      headerColor: "#7286A2",
      fontWeightStrong: 400,
      algorithm: true, // Enable algorithm
    },
    Layout: {
      headerBg: "#E9F4FE",
      siderBg: "#E9F4FE",
    },
    Divider: {
      colorSplit: "#DBDBDB",
      marginLG: 20,
    },
    Modal: {
      headerBg: "#e9f4fe",
      borderRadiusLG: 6,
      marginXS: 0,
      padding: 0,
    },
    Form: {
      labelColor: "#677489",
      labelFontSize: 12,
    },
    Input: {
      colorTextPlaceholder: "#B3B3B3",
      colorText: "rgba(15, 23, 42, 0.851)",
      colorBorder: "#D9D9D9",
      inputFontSize: 13,
      paddingInline: 12,
      paddingBlock: 6,
      lineHeight: 1,
    },
    Select: {
      colorBorder: "#D9D9D9",
      colorTextPlaceholder: "#B3B3B3",
      colorText: "rgba(15, 23, 42, 0.851)",
      inputFontSize: 13,
      lineHeight: 1,
    },
  },
};
