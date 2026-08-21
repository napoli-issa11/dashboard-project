import "./product.scss";
import axios from "axios";
import { useState, useEffect } from "react";
import Single from "../../components/singlepage/Single"
const Product = () => {
    const [singleProduct, setSingleProduct] = useState<any>({})

    useEffect(() => {
        const getProductsAPI = async () => {
            const res = await axios.get("https://6a7f36053183f5fd884af8da.mockapi.io/Products")
            setSingleProduct(res.data[0])
        }
        getProductsAPI()
    }, [])
    return (
        <div className="product">
            <Single SingleItem={singleProduct} />
        </div>
    )
}

export default Product