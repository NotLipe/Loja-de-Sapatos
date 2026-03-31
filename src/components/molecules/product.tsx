import * as S from "./product.styles"

type ProductProps = {
  openPage?: () => void;
  height?: string;
  width?: string;
  margin_left?: string;
}

export const Product = ({openPage, height, width, margin_left}: ProductProps) => {
    return(
        <>
            <S.Container height={height} width={width} margin_left={margin_left}>
                <img src="photo_5.png" alt="" className='tumbnail' onClick={openPage}/>
                <h1 className='title'>Air Force 1</h1>
                <p className='description'>The most versatile you are going to see</p>
                <h2 className='price'>$99,90</h2>
            </S.Container>
        </>
    )
}