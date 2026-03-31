import * as S from "./card.styles"

type CardProps = {
  openList?: () => void
}

export const Card = ({openList}: CardProps) => {
    return(
        <S.Container>
        <div className='info'>
          <h1>Ícons</h1>
          <br />
          <p>The most iconic and best sellers shoes of the past decade</p>
          <br />
          <button onClick={openList}>Buy Now</button>
        </div>
        <div className='photo'>
          <img src="./photo_1.png" alt="" />
        </div>
      </S.Container>
    )
}