import "./add.scss";
import { GridColDef  } from '@mui/x-data-grid';
import {useState} from "react";
import axios from "axios";

type Props = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>,
    columns:GridColDef[],
    slug: string,
    onFocus?: React.FocusEventHandler<HTMLInputElement>,
    setMainData: React.Dispatch<React.SetStateAction<any[]>>,
    mainData: any[]
}
const Add = (props:Props) => {
    const [showMessage, setShowMessage] = useState(false)


    const [ formData, setFormData] = useState({
            lastName: "",
            firstName: "",
            email: "",
            phone: "",
            createdAt: "",
            verified: "flase",
    })

    async function addUser(e: any) {
        e.preventDefault();
        
        const response = await axios.post("https://6a7ef2523183f5fd884aa5fd.mockapi.io/userRows", formData);

        props.setMainData((rowData) => [...rowData, response.data])

        props.setIsOpen(false)
    }

    function handelFocus(item: any) {
        if( ["firstName", "lastName", "email", "producer", "color", "title"].includes(item.field)){
            setShowMessage(true)
            setTimeout(() => {
                setShowMessage(false)
            }, 2500)
        }
        else{
            setShowMessage(false)
        }
    }
    function closeButton () {
        props.setIsOpen(false);
    }
    return(
    <div className="add">
        <div className="lay" onClick={closeButton}></div>
        {showMessage ? (<div className="showMessage">"Note: Text entry for this field is disabled in the live demo version to ensure a clean and secure experience for everyone" </div>) : ""}
        <div className="box">
                <div className="close" onClick={closeButton}>X</div>
                <h2>Add new {props.slug}</h2>
                <form onSubmit={addUser}>
                    {props.columns?.filter((col) => (col.field !=="id" && col.field !=="image" && col.field !=="img"))
                    .map((item, index) => {
                        return(
                            <div className="item" key={index}>
                                <label>{item.headerName}</label>
                                <input 
                                    type={item.type}
                                    placeholder={item.field}
                                    name={item.field}
                                    onChange={(e) => setFormData({...formData, [e.target.name] : e.target.value})}
                                    readOnly={["lastName", "firstName", "email"].includes(item.field)}
                                    onFocus={() => handelFocus(item)}
                                    />
                            </div>
                        )
                    })}                    
                  <button>Send</button>  
                </form>  
        </div>
    </div>
    )
}

export default Add;