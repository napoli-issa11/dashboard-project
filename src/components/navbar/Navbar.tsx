import "./navbar.scss";

type Props={
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
const Navbar =(props:Props) => {

    function showList() {
        props.setOpen((prev) => !prev)
    }
    return (
        <div className="navbar">
            <div className="logo">
                <img className="logo" src="/logo.svg" alt="" />
                <span>ISSA-DASH</span>
                <button className="showList" onClick={showList}>
                    <img src="https://cdn-icons-png.flaticon.com/512/2976/2976215.png" title="menu icons"/>
                </button>
            </div>
            <div className="icons">
                
                <img src="/search.svg" alt="" />
                <img src="/app.svg" alt="" />
                <img src="/expand.svg" alt="" />
                <div className="notifications">
                    <img src="/notifications.svg" alt="" />
                    <span>1</span>
                </div>
                <div className="user">
                    <img src="https://images.pexels.com/photos/11038549/pexels-photo-11038549.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load" alt="" />
                    <div className="name-user">Jane</div>
                </div>
                <img src="/setting.svg" alt="" />
            </div>
        </div>
    )
}

export default Navbar