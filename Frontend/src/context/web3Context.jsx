import { createContext  , useContext  , useState } from "react";

const web3Context = createContext();

export const Web3ContextProvider = ({ children }) => {
  const [web3State, setWeb3State] = useState({
    constract: null,
    account: null,
  });

  console.log("state", web3State);

  return (
    <web3Context.Provider value={{web3State , setWeb3State}}>
      {children}
    </web3Context.Provider>
  );
}


// eslint-disable-next-line react-refresh/only-export-components
export const useWeb3Context = () => {
  const context = useContext(web3Context);
  if (!context) {
    throw new Error("useWeb3Context must be used within a Web3ContextProvider");
  }
  return context;
}