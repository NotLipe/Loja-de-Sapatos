import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    color: ${(props) => props.color ?? 'white'};
    
    h2{
        margin-right: 70px;
        margin-top: 100px;
        cursor: pointer;
    }

    h1{
        font-size: 24px;
        margin-right: 900px;
        margin-left: 100px;
        margin-top: 100px;
        cursor: pointer;
    }

    button{
        margin-top: 82px;
        border: 2px solid ${(props) => props.color ?? 'white'};
        background: transparent;
        cursor: pointer;
        font-size: 20px;
        color: ${(props) => props.color ?? 'white'};
    }
`