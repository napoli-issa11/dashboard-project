import "./users.scss";
import DataTable from "../../components/datatable/DataTable";
import { useMediaQuery } from "@mui/material"
import axios from "axios";
import { GridColDef } from '@mui/x-data-grid';
import { useState, useEffect } from "react";
import Add from "../../components/add/Add";
const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 80 },
  {
    field: "image",
    headerName: "Image",
    width: 70,
    renderCell: (params) => {
      return (
        <img src={params.row.img || "noavatar.png"} className="avatar" alt="" style={{ width: "40px", height: "40px", borderRadius: "50%" }} />
      )
    },
    align: "center",
    headerAlign: "center"
  },
  {
    field: 'firstName',
    headerName: 'First name',
    width: 100,
    editable: true,
    type: "string"
  },
  {
    field: 'lastName',
    headerName: 'Last name',
    width: 100,
    editable: true,
    type: "string"
  },
  {
    field: "email",
    headerName: "Email",
    width: 200,
    editable: true,
    type: "string"
  },
  {
    field: "phone",
    headerName: "Phone",
    width: 120,
    editable: true,
    type: "number"
  },
  {
    field: "createdAt",
    headerName: "Created At",
    width: 120,
    editable: true,
    type: "number"
  },
  {
    field: "verified",
    headerName: "Verified",
    width: 100,
    editable: true,
    type: "boolean"
  },
];


const Users = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [userRows, setUserRows] = useState<any[]>([])

  useEffect(() => {
    const getUserRowsAPI = async () => {
      const response = await axios.get("https://6a7ef2523183f5fd884aa5fd.mockapi.io/userRows")
      setUserRows(response.data)
    }
    getUserRowsAPI()
  }, [])
  function showAddList() {
    setIsOpen(true);
  }

  const isMobile = useMediaQuery("(max-width: 700px)")
  const columnVisibilityModel = {
    id: !isMobile,
    email: !isMobile,
    createdAt: !isMobile

  }
  return (
    <div className="users">
      <div className="adding">
        <h1>Users</h1>
        <button onClick={showAddList}>Add New User</button>
      </div>
      {isOpen && (<Add setIsOpen={setIsOpen} columns={columns} slug="user" setMainData={setUserRows} mainData={userRows} />)}

      <DataTable columns={columns}
        row={userRows}
        slug="users"
        setRow={setUserRows}
        columnVisibilityModel={columnVisibilityModel}
      />

    </div>
  )
}

export default Users