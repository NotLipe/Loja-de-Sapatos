import * as S from "./header.styles"

type HeaderProps = {
    color: string;
}

export const Header = ({color}: HeaderProps) => {
    return(
        <S.Container color={color}>
            <h1>Next Step</h1>
            <h2>Page</h2>
            <h2>Page</h2>
            <button>Get Notified</button>
        </S.Container>
    )
}