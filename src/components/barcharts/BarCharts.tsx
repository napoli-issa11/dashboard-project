import "./barcharts.scss";
import {Bar, BarChart, Tooltip, ResponsiveContainer} from "recharts";
// import { RechartsDevtools } from '@recharts/devtools';

// const data = [
//   {
//     name: 'Page A',
//     uv: 4000,
//     pv: 2400,
//     amt: 2400,
//   },
//   {
//     name: 'Page B',
//     uv: 3000,
//     pv: 1398,
//     amt: 2210,
//   },
//   {
//     name: 'Page C',
//     uv: 2000,
//     pv: 9800,
//     amt: 2290,
//   },
//   {
//     name: 'Page D',
//     uv: 2780,
//     pv: 3908,
//     amt: 2000,
//   },
//   {
//     name: 'Page E',
//     uv: 1890,
//     pv: 4800,
//     amt: 2181,
//   },
//   {
//     name: 'Page F',
//     uv: 2390,
//     pv: 3800,
//     amt: 2500,
//   },
//   {
//     name: 'Page G',
//     uv: 3490,
//     pv: 4300,
//     amt: 2100,
//   },
// ];
type Props = {
    title: string,
  color: string,
  dataKey: string,
  chartData: object []
}
const BarCharts = (props:Props) => {
    return (
        <div className="barCharts">
            <h2>{props.title}</h2>
            <div className="barChartsData">
                <ResponsiveContainer width= '100%' height="100%">
                    <BarChart
                        data={props.chartData}
                        margin={{ top: 10, right:0, left:0, bottom:10}}
                    >
                        <Tooltip 
                            contentStyle={{backgroundColor:"transparent", border:"none"}} 
                            labelStyle={{display: "none", }}
                            itemStyle={{color: "white"}}
                            cursor={{fill: "transparent"}}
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