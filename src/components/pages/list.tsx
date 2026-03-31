import { Header } from "../molecules/header"
import * as S from "./list.styles"
import { Product } from "../molecules/product"

export const List = () => {
    return(
        <S.Container>
            <Header color="black"/>
            <div className="headline">
                <h1>Icon Series</h1> <br />
                <p>The most iconic shoes from the past decade, style is not a problem</p> <br />
                <div className="content">
                    <Product margin_left="20px"/>
                    <Product margin_left="20px"/>
                    <Product margin_left="20px"/>
                    <Product margin_left="20px"/>
                </div>
                <div className="content">
                    <Product margin_left="20px"/>
                    <Product margin_left="20px"/>
                    <Product margin_left="20px"/>
                    <Product margin_left="20px"/>
                </div>
            </div>
        </S.Container>  
    )
}