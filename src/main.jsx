import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";

import App from "features/app/components/routes/";

import store from "./store";

import "styles/global.scss";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>,
);
