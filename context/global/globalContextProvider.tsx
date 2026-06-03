import React, { ReactNode, useState, useContext, createContext } from "react";

export interface GlobalContextType {
  pageTitle: string;
  updatePageTile: (pageTitle: string) => void;
}

const initialState: GlobalContextType = {
  pageTitle: "",
  updatePageTile: () => {},
};

export const GlobalContext = createContext<GlobalContextType>(initialState);

export const useGlobalContext = () => useContext(GlobalContext);

export const GlobalContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [pageTitle, setPageTitle] = useState(initialState.pageTitle);

  const updatePageTile = (pageTitle: string) => {
    setPageTitle(pageTitle);
  };

  return (
    <GlobalContext.Provider value={{ pageTitle, updatePageTile }}>
      {children}
    </GlobalContext.Provider>
  );
};
