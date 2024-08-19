import React, { useContext } from "react";
import { LoadingContext } from "@/context/LoadingProvider";
import LoadingOverlay from "./LoadingOverlay";

const Loading = () => {
  const { loading } = useContext(LoadingContext);

  return <>{loading && <LoadingOverlay />}</>;
};

export default Loading;
