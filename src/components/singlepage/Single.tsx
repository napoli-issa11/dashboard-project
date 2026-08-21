import "./single.scss";
import { Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
import { ResponsiveContainer } from "recharts";

type Props = {
    SingleItem: {
        id?: number | string,
        img?: string,
        title?: string,
        info: object,
        chart?: {
            dataKeys: { name: string; color: string }[],
            data?: { name: string; visits?: number; clicks?: number; orders?: number }[]
        }
        activities?: {
            text: string,
            time: string
        }[]
    }
}

const Single = (props: Props) => {
    return (
        <div className="single">
            <div className="view">
                <div className="info">
                    <div className="topInfo">
                        <img src={props.SingleItem.img} alt="" />
                        <h3>{props.SingleItem.title}</h3>
                        <button>Update</button>
                    </div>
                    <div className="details">
                        {props.SingleItem?.info && Object.entries(props.SingleItem.info).map(([key, value]) => (
                            <div className="item" key={key}>
                                <span>{key}: </span>
                                <span className="value">{value} </span>
                            </div>
                        ))}
                    </div>
                </div>
                <hr />
                <div className="chart">
                    <ResponsiveContainer width="80%" height={300}>
                        <LineChart
                            responsive
                            data={props.SingleItem.chart?.data}
                        >
                            <XAxis dataKey="name" padding={{ left: 30, right: 30 }} stroke="#ffffff72" />
                            <YAxis width="auto" stroke="#ffffff72" />
                            <Tooltip
                                cursor={{ stroke: 'var(--color-border-2)' }}
                                contentStyle={{ backgroundColor: 'white', borderColor: 'var(--color-border-2)' }}
                            />
                            <Legend />
                            {props.SingleItem.chart?.dataKeys.map((line) => {
                                return (
                                    <div className="line" key={line.name}><Line
                                        type="monotone"
                                        dataKey={line.name}
                                        stroke={line.color}
                                        dot={{
                                            fill: 'white',
                                        }}
                                    /></div>
                                )
                            })}
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="activities">
                <h2>Latest Activities</h2>
                <ul>
                    {props.SingleItem.activities?.map((activity, index) => (
                        <li key={index}>
                            <div className="text">
                                <p>{activity.text}</p>
                                <time>{activity.time}</time>
                            </div>
                        </li>
                    ))}

                </ul>
            </div>
        </div>
    )
}
export default Single;
