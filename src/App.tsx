import { Provider } from "react-redux";
import { useTranslation } from "react-i18next";
import { ConfigProvider, App as AppProvider } from "antd";

import store from "@/redux/store";
import NotificationComponent from "@/shared/Notification";
import RoutesComponent from "@/root/RoutesComponent";

import { themeConfig } from "./ThemeConfig";

import "./i18n/i18n";
import Notification from "./shared/Message";

function App() {
  const { i18n } = useTranslation();

  return (
    <ConfigProvider direction={i18n.dir()} theme={themeConfig}>
      <Provider store={store}>
        <AppProvider>
          <RoutesComponent />
          <NotificationComponent />
          <Notification />
        </AppProvider>
      </Provider>
    </ConfigProvider>
  );
}

export default App;
