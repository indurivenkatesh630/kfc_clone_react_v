import React from "react";
export default  class OrderContainer extends React.Component{
     constructor(props){
        super(props)
    }
    render(){
                console.log(this.props);
        return <>
            <div className="order-container">
                <div className="order-card">
                    <img src={this.props.imgSrc} alt={this.props.badgeText} className="food-image"></img>
                    <div className="content-section">
                        <h1>{this.props.title}</h1>
                        <p> {this.props.minOrder}</p>
                        <p>{this.props.detailsLink}</p>
                        <button className="apply-btn">{this.props.apply}</button>
                    </div>
                </div>
            </div>
        </>
    }
             /* <div className="carousel-wrapper">
                 <button className="carousel-btn left-btn">‹</button>
                 <div className="cards-container">
                     <div className="order-card">
                        <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=75.87" alt="FREE CLASSIC GINGER" className="food-image"></img>
                        <div className="content-section">
                            <h1>FREE CLASSIC GINGER</h1>
                            <p>Min. Order Value 499</p>
                            <p>View Details</p>
                            <button className="apply-btn">Apply Order</button>
                        </div>
                     </div>
                      <div className="order-card">
                        <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=75.87" alt="FREE CLASSIC GINGER" className="food-image"></img>
                        <div className="content-section">
                            <h1>FREE CLASSIC GINGER</h1>
                            <p>Min. Order Value 499</p>
                            <p>View Details</p>
                            <button className="apply-btn">Apply Order</button>
                        </div>
                     </div>
                      <div className="order-card">
                        <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=75.87" alt="FREE CLASSIC GINGER" className="food-image"></img>
                        <div className="content-section">
                            <h1>FREE CLASSIC GINGER</h1>
                            <p>Min. Order Value 499</p>
                            <p>View Details</p>
                            <button className="apply-btn">Apply Order</button>
                        </div>
                     </div>
                      <div className="order-card">
                        <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=75.87" alt="FREE CLASSIC GINGER" className="food-image"></img>
                        <div className="content-section">
                            <h1>FREE CLASSIC GINGER</h1>
                            <p>Min. Order Value 499</p>
                            <p>View Details</p>
                            <button className="apply-btn">Apply Order</button>
                        </div>
                     </div>
                 </div>
                 <button className="carousel-btn right-btn">›</button>
             </div> */}
    