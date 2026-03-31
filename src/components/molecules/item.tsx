import * as S from "./item.styles"

export const Item = () => {
    return(
        <S.Container>
            <div className="container">
                <img src="photo_4.png" alt="" className='tumbnail'/>
            </div>
            <h1 className='title2'>Air Force 1</h1>
            <p className='description'>The most versatile you are going to see</p>
            <h2 className='price'>$99,90</h2>
        </S.Container>
    )
}