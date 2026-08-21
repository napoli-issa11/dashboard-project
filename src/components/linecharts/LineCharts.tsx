import "./linecharts.scss";
import { Link } from "react-router-dom";
import { Line, LineChart, Tooltip } from 'recharts';

type Props = {
  color: string,
  icon: string,
  title: string,
  number: string | number,
  dataKey: string,
  percentage: number,
  chartData: object []
}
const LineCharts = (props:Props) => {
    return (
            <div className="lineCharts">
            <div className="infoCharts">
                <div className="info">
                    <img src={props.icon} alt="" />
                    <span>{props.title}</span>
                </div>
                <h2 className="number">{props.number}</h2>
                <Link to="/">
                    <span style={{color: props.color}}>View all</span>
                </Link>
            </div>
            <div className="lineChartsData">
                    <LineChart
                        data={props.chartData}
                        width={100}
                        height={100}
                        >
                          <Tooltip
                            contentStyle={{background:"none", border:"none"}} 
                            labelStyle={{display: "none"}}
                            position={{x: 0, y:50}}
                          />
                        <Line
                            type="monotone"
                            dataKey={props.dataKey}
                            stroke={props.color}
                            strokeWidth={2}
                            dot={false}
                        />
                    </LineChart>
                
                <div className="infoChartLine">
                    <span style={{color: props.percentage > 0 ? "limegreen" : "tomato"}}>{props.percentage}%</span>
                    <span>this month</span>
                </div>
            </div>
          </div>
    )
}
export default LineCharts;