export const themeConfig = {
  // refer below link for more clarity and easy customizations
  // https://ant.design/theme-editor#Color
  token: {
    fontFamily: "'Noto Sans', sans-serif",
    colorText: "var(--ebony-clay)",
    secondaryGrey: "var(--gull-gray)",
    linkIconColor: "#7286A2", // TODO: @sangeeta use colour constants here
    grey86: "var(--grey86)",
    colorPrimary: "#205cd1",
    chambrayGrey: "var(--chambray-grey)",
    colorError: "#ff4949",
  },
  components: {
    // add component level Tokens here alognwith your component name first
    Typography: {
      titleMarginBottom: 0,
      titleMarginTop: 0,
    },
    Button: {
      colorPrimary: "var(--primary)",
      primaryColor: "var(--light)",
      primaryShadow: "none",
      colorPrimaryHover: "var(--dodger-blue)",
      colorText: "var(--ebony-clay)",
      paddingBlock: 5,
      paddingInline: 16,
      borderRadius: 8,
      fontSize: 12,
      fontWeight: 500,
      defaultBg: "var(--grey93)",
      defaultBorderColor: "var(--grey86)",
      colorError: "var(--persian-red)",
    },
    Table: {
      headerBg: "var(--grey98Shade)",
      headerColor: "var(--light-slate-gray)",
      fontWeightStrong: 400,
    },
    Layout: {
      headerBg: "var(--alice-blue)",
      siderBg: "var(--alice-blue)",
    },
    Divider: {
      colorSplit: "var(--grey86)",
      marginLG: 20,
    },
    Modal: {
      headerBg: "var(--alice-blue)",
      borderRadiusLG: 6,
      marginXS: 0,
      padding: 0,
    },
    Form: {
      labelColor: "var( --light-slate-gray)",
      labelFontSize: 12,
      fontSize: 13,
    },
    Input: {
      colorTextPlaceholder: "var(--grey70)",
      colorText: "rgba(15, 23, 42, 0.851)",
      colorBorder: "var(--grey85)",
      inputFontSize: 13,
      paddingInline: 12,
      paddingBlock: 6,
      lineHeight: 1,
    },
    Select: {
      colorBorder: "var(--grey85)",
      colorTextPlaceholder: "var(--grey70)",
      colorText: "rgba(15, 23, 42, 0.851)",
      fontSize: 13,
    },
    Radio: {
      colorText: "rgba(15, 23, 42, 0.851)",
      fontSize: 13,
    },
    Checkbox: {
      colorText: "rgba(15, 23, 42, 0.851)",
      fontSize: 13,
    },
    Collapse: {
      headerBg: "var(--light)",
      colorBorder: "var(--grey86)",
      borderRadiusLG: 6,
    },
    Tooltip: {
      colorBgSpotlight: "var(--light-slate-gray)",
      colorText: "var(--light)",
      fontSize: 10,
    },
  },
};
