"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { ITab } from "@/app/interfaces/tab/ITab";
import { Tab, TabList } from "@fluentui/react-components";
import { useState } from "react";

interface ITabList {
    tabList: ITab[];
  }
export const TabListComponent = (props:ITabList) => {
 const [selectedTab, setSelectedTab] = useState(props.tabList?.[0].text);

    const onTabSelect = (e:any, data:any) => {
      setSelectedTab(data.value);
    };
  
    return (
      <>
        <TabList
          size="small"
          onTabSelect={onTabSelect}
          defaultSelectedValue={props.tabList?.[0].text}
        >
          {props.tabList?.map((tab, index) => (
            <Tab key={index}  value={tab.text}>
              {tab.text}
            </Tab>
          ))}
        </TabList>
        <div
          style={{
            height: '100%',
          }}
        >
          {props.tabList?.find((tab) => tab.text === selectedTab)?.children}
        </div>
      </>
  
    );
}