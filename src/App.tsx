import { Provider } from "react-redux";
import { useTranslation } from "react-i18next";
import { ConfigProvider, App as AppProvider } from "antd";

import store from "@/redux/store";
import NotificationComponent from "@/shared/Notification";
import RoutesComponent from "@/root/RoutesComponent";

import "./i18n/i18n";

function App() {
  const { i18n } = useTranslation();

  return (
    <ConfigProvider direction={i18n.dir()}>
      <Provider store={store}>
        <AppProvider>
          <RoutesComponent />
          <NotificationComponent />
        </AppProvider>
      </Provider>
    </ConfigProvider>
  );
}

export default App;
