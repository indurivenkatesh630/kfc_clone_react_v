import React from "react";
export default class MenuDish extends React.Component{
   
    render(){
        return (
            <>
                <div id="parent-div">
                    <h2 className="menu-heading">BROWSE MENU CATEGORIES</h2>
                    <div className="layout-container">
                        <div className="left-section">
                            <div className="image-card">
                                <img src="https://images.ctfassets.net/wtodlh47qxpt/wAKmOMcpTm0yfspLrl20B/a49799960b22ba96b733f54971d96825/KFC-category-EPIC-Bucket-1_All-in-one-bucket-delivery_-28th-JAN_1.jpg?fm=webp&fit=fill" alt="EPIC BUCKET OF THE DAY" className="grid-img" />
                                <div className="name-box epic-box">EPIC BUCKET OF THE DAY</div>
                            </div>
                            <div className="small-images-grid">
                                <div className="image-card small-card">
                                    <img src="https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill" alt="BURGERS" className="grid-img" />
                                    <div className="name-box small-box">BURGERS</div>
                                </div>
                                <div className="image-card small-card">
                                    <img src="https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill" alt="CHICKEN BUCKETS" className="grid-img" />
                                    <div className="name-box small-box">CHICKEN BUCKETS</div>
                                </div>
                            </div>
                        </div>
                        <div className="right-section">
                            <div className="image-card">
                                <img src="https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill" alt="GOLD EDITION" className="grid-img" />
                                <div className="name-box">GOLD EDITION</div>
                            </div>
                            <div className="image-card">
                                <img src="https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill" alt="BOX MEALS" className="grid-img" />
                                <div className="name-box">BOX MEALS</div>
                            </div>
                            <div className="image-card">
                                <img src="https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill" alt="VARIETY BUCKET" className="grid-img" />
                                <div className="name-box">VARIETY BUCKET</div>
                            </div>
                            <div className="image-card">
                                <img src="https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill" alt="VEG" className="grid-img" />
                                <div className="name-box">VEG</div>
                            </div>
                            <div className="image-card">
                                <img src="https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill" alt="SNACKS" className="grid-img" />
                                <div className="name-box">SNACKS</div>
                            </div>
                            <div className="image-card">
                                <img src="https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill" alt="RICE BOWLS" className="grid-img" />
                                <div className="name-box">RICE BOWLS</div>
                            </div>
                        </div>
                    </div>
                    <div className="bottom-container">
                        <div className="image-card beverage-bottom">
                            <img src="https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill" alt="BEVERAGE & DESSERTS" className="grid-img" />
                            <div className="name-box">BEVERAGE & DESSERTS</div>
                        </div>
                        <div className="image-card wide-card view-menu">
                            <img src="https://online.kfc.co.in/static/media/Finger_lickInDesk.a7d05386.svg" alt="View All Menu" className="grid-img" />
                            <div className="name-box">View All Menu</div>
                        </div>
                    </div> 
                </div>
            </>
        );
    }
}