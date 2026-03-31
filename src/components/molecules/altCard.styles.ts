import styled from "styled-components";

export const Container = styled.div`

display: flex;
background-color: white;
margin-top: 100px;

.info{
  height: 500px;
  width: 50%;
  display: flex;
  padding: 100px;
  flex-direction: column;
}

.photo{
  background-color: white;
  height: 500px;
  width: 550px;
  margin-top: 50px;
  margin-left: 50px;
  margin-bottom: 10px;
  display: flex;
  justify-content: center;
}

button{
  cursor: pointer;
}
`