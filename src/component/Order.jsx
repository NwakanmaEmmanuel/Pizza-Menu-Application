import '../App.css'

function Order( {  closeHour, openHour }){

    return(
        <div className="order">
            <p>
                We're open from {openHour}:00 to {closeHour}:00. Come visit us or order
            online.
            </p>
            We're open from {openHour}:00 to {closeHour}:00. Come visit us or order
            online.
        </div>
    )
}

export default Order