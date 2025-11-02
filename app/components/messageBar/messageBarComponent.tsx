"use client";

import { Button, makeStyles, MessageBar, MessageBarActions, MessageBarBody, MessageBarIntent, MessageBarTitle } from "@fluentui/react-components";
import { useState } from "react";
import { DismissRegular } from "@fluentui/react-icons";

interface MessageBarSuccess {
  text: string;
  showAction?: boolean;
  type: MessageBarIntent;
  intro: string
  showTitle?: boolean;

}
const useStyles = makeStyles({
  compact: {
    width: "100%",
  },
});



export const MessageBarComponent = (props: MessageBarSuccess) => {
  const [isView, setIsView] = useState<boolean>(true);
  const styles = useStyles();

  const close = () => {
    if (isView) {
      setIsView(false);
    }
  };

  return (
    <>
      {isView && (
        <div>
          <MessageBar
            className={styles.compact}
            politeness="assertive"
            key={props.type}
            intent={props.type}
            shape="rounded"
          >
            {props.showTitle ? (
              <MessageBarBody>
                <MessageBarTitle>{props.intro}</MessageBarTitle>
                {props.text}
              </MessageBarBody>
            ) : (
              <MessageBarBody>
                {props.text}
              </MessageBarBody>
            )}
            {props.showAction ? (
              <MessageBarActions
                containerAction={
                  <Button
                    onClick={close}
                    appearance="transparent"
                    icon={<DismissRegular />}
                  />
                }
              ></MessageBarActions>
            ) : (
              true
            )}
          </MessageBar>
        </div>
      )}
    </>
  );
};