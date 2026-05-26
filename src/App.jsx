import { useEffect, useState } from "react"
import { Routes, Route, useLocation } from "react-router"
import {
  TopBar,
  Sidebar
} from "./components";
import {
  ContactList,
  ContactDetail,
  ContactForm,
  PlaceholderPage,
  Labels
} from "./pages";
import { SEED } from "./constants/seed"
import { useSidebar } from "./context/SidebarContext";

const App = () => {
  const [q, setQ] = useState('');
  const [isDark, setIsDark] = useState(false);
  const [contacts, setContacts] = useState(JSON.parse(localStorage.getItem("contacts")) || SEED);
  const { isVisible, setIsVisible } = useSidebar();

  const location = useLocation();


  useEffect(()=>{
    localStorage.setItem("contacts", JSON.stringify(contacts));
  },[contacts])

  useEffect(()=>{
    setIsVisible(!isVisible);
  },[location])

  useEffect(() => {
    document.body.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <>
      <TopBar q={q} setQ={setQ} isVisible={isVisible} setIsVisible={setIsVisible} />
      <div className="app-layout">
        <Sidebar isVisible={isVisible} isDark={isDark} setIsDark={setIsDark} />
        <main className="main">
          <Routes>
            <Route path="/" element={<ContactList contacts={contacts} q={q} />} />
            <Route path="/contact/:id" element={<ContactDetail contacts={contacts} />} />
            <Route path="/new" element={<ContactForm contacts={contacts} setContacts={setContacts} />} />
            <Route path="/edit/:id" element={<ContactForm contacts={contacts} setContacts={setContacts} edit />} />
            <Route path="/frequent" element={<PlaceholderPage icon="bi-clock-history" title="Frequently contacted" desc="People you contact most will appear here." />} />
            <Route path="/directory" element={<PlaceholderPage icon="bi-building" title="Directory" desc="Your organization's contacts will appear here." />} />
            <Route path="/label/:name" element={<Labels contacts={contacts} q={q} />} />
            <Route path="/trash" element={<PlaceholderPage icon="bi-trash" title="Trash" desc="Deleted contacts stay here for 30 days." />} />
            <Route path="/merge" element={<PlaceholderPage icon="bi-intersect" title="Merge & fix" desc="Duplicate contacts will appear here." />} />
            <Route path="/import" element={<PlaceholderPage icon="bi-upload" title="Import contacts" desc="Upload a CSV or vCard file." />} />
            <Route path="/export" element={<PlaceholderPage icon="bi-download" title="Export contacts" desc="Download your contacts as a CSV or vCard." />} />
          </Routes>
        </main>
      </div>
    </>
  )
}

export default App
