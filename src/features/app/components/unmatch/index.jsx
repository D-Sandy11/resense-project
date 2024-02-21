import React from "react";

import NotFoundImg from "assets/404NotFound.jpg";

const NoRouteMatch = () => {
  return <img src={NotFoundImg} alt="Page not found" />;
};

export default NoRouteMatch;
