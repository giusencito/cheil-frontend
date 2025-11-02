"use client";

import { Field, ProgressBar } from "@fluentui/react-components";

interface IMessageProgressBar {
  message?: string;
}

export const ProgressBarLoading = (props: IMessageProgressBar) => {
  return (
    <>
      <Field
        style={{ textAlign: "center" }}
        hint={(props.message ?? "Cargando") + "..."}
      >
        <ProgressBar />
      </Field>
    </>
  );
};