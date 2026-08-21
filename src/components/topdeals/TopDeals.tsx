import "./topDeals.scss";
// import {topDealUsers} from "../../data";
import axios from "axios";
import { useState, useEffect } from "react";

const TopDeals = () => {
    const [topDealUsers, settopDealUsers] = useState<any[]>([])

    useEffect(() => {
        const getTopUsersAPI = async () => {
            const res = await axios.get("https://6a7f25c83183f5fd884aec12.mockapi.io/TopDealsUsers")
            settopDealUsers(res.data)
        }
        getTopUsersAPI()
    }, [])
    return (
        <div className="topDeals">
            <h1>Top Deals</h1>
            {topDealUsers.map((topUsers) => {
                return (
                    <div className="detalis" key={topUsers.id}>
                        <div className="info">
                            <img src={topUsers.img} alt="" />
                            <div className="email-name">
                                <div className="name">{topUsers.username}</div>
                                <div className="email">{topUsers.email}</div>
                            </div>
                        </div>
                        <div className="amount">${topUsers.amount}</div>
                    </div>
                )
            })}
        </div>
    )
}
export default TopDeals;