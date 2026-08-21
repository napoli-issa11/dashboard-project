import "./piecharts.scss"
import { PieChart, Pie, ResponsiveContainer, Tooltip } from "recharts";

type Props = {
    data?: {
        name: string;
        value: number;
        fill: string;
    }[];
}
const defaultData = [
    { name: 'Mobile', value: 400, fill: '#0088FE' },
    { name: 'Desktop', value: 300, fill: '#00C49F' },
    { name: 'Laptop', value: 300, fill: '#FFBB28' },
    { name: 'Tablet', value: 200, fill: '#FF8042' },
];

const PieCharts = ({ data = defaultData }: Props) => {
    return (
        <div className="pieCharts">
            <h1>Leads by Source</h1>
            <div className="pieChartsdata">
                <ResponsiveContainer width="99%" height={280}>
                    <PieChart >
                        <Tooltip
                            cursor={true} />
                        <Pie
                            data={data}
                            innerRadius="70%"
                            outerRadius="90%"
                            paddingAngle={3}
                            dataKey="value"
                            nameKey="name"
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="info-details">
                {data.map((item) => {
                    return (
                        <div className="details" key={item.name}>
                            <div className="info">
                                <div className="dot" style={{ backgroundColor: item.fill }}></div>
                                <span>{item.name}</span>
                            </div>
                            <span>{item.value}</span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default PieCharts;