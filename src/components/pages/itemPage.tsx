import { Header } from "../molecules/header"
import * as S from "./itemPage.styles"
import { Product } from "../molecules/product"

export const ItemPage = () => {
    return(
        <>
            <S.Container>
                <Header color="black"/>
                <div className="article">
                    <img src="./photo_6.png" alt="" className="tumb"/>
                    <div className="section">
                        <h1 className="title">Air Jordan 1</h1> <br />
                        <p className="description">Icons</p> <br />
                        <h2 className="price">$119,90</h2> <br />
                        <p className="description">Body text for describing what this product is and why this product is simply a must-buy.</p>
                        <br /> <br />
                        <button className="buy">Add to Cart</button>
                    </div>
                </div>
                <h1 className="title2">Related Products</h1>
                <div className="page">
                    <Product margin_left="20px" height="300px" width="300px" />
                    <Product margin_left="20px" height="300px" width="300px" />
                    <Product margin_left="20px" height="300px" width="300px" />
                    <Product margin_left="20px" height="300px" width="300px" />
                </div>
            </S.Container>
        </>
    )
}