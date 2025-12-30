import React from "react";
import Header  from "./classcomponentfiles/Header";
import Navbar from "./classcomponentfiles/Navbar";
import MenuDish from "./classcomponentfiles/MenuDish";
import OrderContainer from "./classcomponentfiles/OrderContainer";
import Footer from "./classcomponentfiles/Footer";
import { offerData, footerData } from "./data";

export default class KfcFile extends React.Component{
    render(){
        return <>
            <Header/>
            <Navbar/>
            <MenuDish/>
        <div style={{display:"flex",
                     flexWrap:"wrap",
                     gap:"40px",
                     marginLeft:"90px",
                     marginBottom:"10px"}}>
            {offerData.map(order=><OrderContainer 
            imgSrc={order.bannerImage} badgeText={order.badgeText}
            title={order.title} 
            minOrder={order.minOrderValue} 
            detailsLink={order.detailsLink}
            apply={order.ctaText} />)}
       </div>
       
        <Footer  columns={footerData.columns}
                 brand={footerData.brand}
                 extra={footerData.extras}
                 socialLinks={footerData.socialLinks}
                 copyRight={footerData.copyright}/>
    
         </>
    }
}