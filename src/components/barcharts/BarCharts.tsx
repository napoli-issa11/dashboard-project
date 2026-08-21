import "./barcharts.scss";
import { Bar, BarChart, Tooltip, ResponsiveContainer } from "recharts";

type Props = {
    title: string,
    color: string,
    dataKey: string,
    chartData: object[]
}
const BarCharts = (props: Props) => {
    return (
        <div className="barCharts">
            <h2>{props.title}</h2>
            <div className="barChartsData">
                <ResponsiveContainer width='100%' height="100%">
                    <BarChart
                        data={props.chartData}
                        margin={{ top: 10, right: 0, left: 0, bottom: 10 }}
                    >
                        <Tooltip
                            contentStyle={{ backgroundColor: "transparent", border: "none" }}
                            labelStyle={{ display: "none", }}
                            itemStyle={{ color: "white" }}
                            cursor={{ fill: "transparent" }}
                        />
                        <Bar
                            dataKey={props.dataKey}
                            fill={props.color}
                            maxBarSize={30}
                        >
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
export default BarCharts;