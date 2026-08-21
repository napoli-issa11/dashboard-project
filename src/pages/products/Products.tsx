import "./products.scss";
import DataTable from "../../components/datatable/DataTable";
import Add from "../../components/add/Add";
import axios from "axios";
import { useState, useEffect } from "react";
import { GridColDef } from '@mui/x-data-grid';


const columns: GridColDef[] = [
    {
        field: "id",
        headerName: "ID",
        width: 80
    },
    {
        field: "img",
        headerName: "Image",
        width: 80,
        renderCell: (params) => {
            return (
                <img src={params.row.img || "noavatar.png"} className="avatar" alt="" style={{ width: "40px", height: "40px" }} />
            )
        }
    },
    {
        field: "title",
        headerName: "Title",
        width: 220
    },
    {
        field: "color",
        headerName: "Color",
        width: 80
    },
    {
        field: "price",
        headerName: "Price",
        width: 100
    },
    {
        field: "producer",
        headerName: "Producer",
        width: 80
    },
    {
        field: "createdAt",
        headerName: "Created At",
        width: 140
    },
    {
        field: "inStock",
        headerName: "in Stock",
        width: 80,
        type: "boolean"
    },
]


const Products = () => {
    const [products, setProducts] = useState<any[]>([])
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        const getProductsAPI = async () => {
            const res = await axios.get("https://6a7f25c83183f5fd884aec12.mockapi.io/Products")
            setProducts(res.data)
        }
        getProductsAPI()
    }, [])

    function showAddList() {
        setIsOpen(true);
    }
    return (
        <div className="products">
            <div className="adding">
                <h1>Products</h1>
                <button onClick={showAddList}>Add New Product</button>
            </div>
            {isOpen && (<Add setIsOpen={setIsOpen} columns={columns} slug="product" mainData={products} setMainData={setProducts} />)}
            <DataTable columns={columns} row={products} slug="products" setRow={setProducts} />
        </div>
    )
}

export default Products