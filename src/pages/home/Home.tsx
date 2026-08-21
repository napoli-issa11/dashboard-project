import "./home.scss";
import TopDeals from "../../components/topdeals/TopDeals";
import LineCharts from "../../components/linecharts/LineCharts";
import { chartBoxUser, chartBoxRevenue, chartBoxConversion, chartBoxProduct, barChartBoxVisit, barChartBoxRevenue } from "../../data";
import BarCharts from "../../components/barcharts/BarCharts";
import AreaCharts from "../../components/areacharts/AreaCharts";
import PieCharts from "../../components/piecharts/PieCharts";
const Home = () => {
    return (
        <div className="home">
            <div className="box box1"><TopDeals /></div>
            <div className="box box2"><LineCharts {...chartBoxUser} /></div>
            <div className="box box3"><LineCharts {...chartBoxProduct} /></div>
            <div className="box box4"><PieCharts /></div>
            <div className="box box5"><LineCharts {...chartBoxConversion} /></div>
            <div className="box box6"><LineCharts {...chartBoxRevenue} /></div>
            <div className="box box7"><BarCharts {...barChartBoxVisit} /></div>
            <div className="box box8"><AreaCharts /></div>
            <div className="box box9"><BarCharts {...barChartBoxRevenue} /></div>
        </div>
    )
}
export default Home