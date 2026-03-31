import styled from "styled-components";

type ProductProps = {
  height?: string;
  width?: string;
  margin_left?: string;
}

export const Container = styled.div<ProductProps>`

margin-left: ${(props) => props.margin_left ?? '50px'};

.description{
  font-size: 18px;
  opacity: 75%;
}

.tumbnail{
  height: ${(props) => props.height ?? '310px'};
  width: ${(props) => props.width ?? '310px'};
  cursor: pointer;
}

.title{
  color: black;
  font-size: 24px;
}

`