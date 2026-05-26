import { useParams } from "react-router"
import { ContactList } from "../pages"
import { useEffect, useState } from "react";

const Labels = ({ contacts, q }) => {
  const [ FilteredContacts, setFilteredContacts ] = useState([])
  const { name } = useParams();
  
  useEffect(()=>{
      setFilteredContacts(contacts.filter(c=>c.label.toLowerCase() === name))
  },[contacts, name])


  return (
    <div>
      <ContactList contacts={FilteredContacts} q={q} />
    </div>
  )
}

export default Labels