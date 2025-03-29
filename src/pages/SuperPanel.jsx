import React from "react";
import { ContextProvider } from "../contexts/ContextProvider";
import { Admin } from "./Admin/Admin";

export function SuperPanel() {
  return (
    <ContextProvider>
      <Admin />
    </ContextProvider>
  );
}
