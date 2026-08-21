import "./menu.scss";
import  {menu}  from "../../data";
import {Link} from "react-router-dom";

type Props= {
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
const Menu =(props:Props) => {
    return (
        <div className="menu">
            {menu.map((title) => {
                return (
                    <div className="titles" key={title.id}>
                        <span className="title">{title.title}</span>
                        {title.listItems.map((item) => {
                            return (
                                <Link to={`${item.url}`} onClick={() => props.setOpen(false)} className="listTitls" key={item.id}>
                                    <img src={`/${item.icon}`} alt="" />
                                    <span>{item.title}</span>
                                </Link>
                            )
                        })}
                    </div>
                )
            })}
        </div>
    )
}

export default Menu