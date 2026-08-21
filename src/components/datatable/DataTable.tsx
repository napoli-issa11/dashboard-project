import "./datatable.scss";
import { DataGrid, GridColDef,  } from '@mui/x-data-grid';
import {Link} from "react-router-dom";
import axios from "axios";

type Props= {
    columns: GridColDef[];
    row: object [];
    slug: string;
    setRow: React.Dispatch<React.SetStateAction<any[]>>
    columnVisibilityModel?: {
    id: boolean;
    email: boolean;
    createdAt: boolean;
}
}
const DataTable = (props:Props) => {
    const addColumn:any = {
    field:"action",
    headerName:"Action",
    width:150,
    renderCell: (params: any) => {
        return (
            <div className="action">
                <Link to={`/${props.slug}/${params.row.id}`} className="view"><img src="view.svg" alt="" /></Link>
                <div className="delete" onClick={() => deleteUser(params.row.id)}><img src="delete.svg" alt="" /></div>
            </div>
        )
    }
  }
  const deleteUser = async (id : string | number) => {
        await axios.delete(`https://6a7ef2523183f5fd884aa5fd.mockapi.io/userRows/${id}`)
        props.setRow(props.row.filter((item: any) => item.id !== id ))
    }
    return (
        <div className="dataTable">
                <DataGrid
                    rows={props.row}
                    columns={[...props.columns, addColumn]}
                    columnVisibilityModel={props.columnVisibilityModel}
                    initialState={{
                    pagination: {
                        paginationModel: {
                        pageSize: 10,
                        },
                    },
                    }}
                    pageSizeOptions={[10]}
                    checkboxSelection
                    disableRowSelectionOnClick
                    disableColumnSelector
                    disableColumnFilter
                    showToolbar  
                />
            </div>
    )
}
export default DataTable;