import { useContext, createContext, useState } from "react"

export const SidebarContext = createContext(false);

const SidebarContextProvider = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <SidebarContext.Provider value={{isVisible, setIsVisible}}>
      {children}
    </SidebarContext.Provider>
  )
}

export default SidebarContextProvider;

export const useSidebar = () =>{
  return useContext(SidebarContext);
}