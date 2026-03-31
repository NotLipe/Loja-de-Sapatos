import * as S from "./altCard.styles"

type AltCardProps = {
  openList?: () => void
}

export const ALtCard = ({openList}: AltCardProps) => {
    return(
        <S.Container>
        <div className='photo'>
          <img src="./photo_3.png" alt=""/>
        </div>
        <div className='info'>
          <h1>Ícons</h1>
          <br />
          <p>The most iconic and best sellers shoes of the past decade</p>
          <br />
          <button onClick={openList}>Buy Now</button>
        </div>
      </S.Container>
    )
}