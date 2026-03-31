import * as S from "../organisms/banner.styles"
import { Header } from "../molecules/header"

export const Banner = () => {

    return(
        <S.Container>
            <Header color="white"/>
        <div className='title'>
          <h1>Next Step</h1>
          <p>The best for the best</p>
        </div>
      </S.Container>
    )
}