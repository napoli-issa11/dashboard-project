import "./user.scss";
import axios from "axios";
import { useState, useEffect } from "react";
import Single from "../../components/singlepage/Single";

const User = () => {
    const [singleUser, setSingleUser] = useState<any>([])
    useEffect(() => {
        const getSingleUserAPI = async () => {
            const res = await axios.get("https://6a7f36053183f5fd884af8da.mockapi.io/SingleUser")
            setSingleUser(res.data[0])
        }
        getSingleUserAPI()
    }, [])
    return (
        <div className="user">
            <Single SingleItem={singleUser} />
        </div>
    )
}

export default User