import styled from "styled-components";

export const RadarButton = styled.button`
    position: absolute;
    top: 60px;
    right: 30px;
    outline: none;
    padding: 10px;
    border: 1px solid #0c1a6c;
    border-radius: 7px;
    color: #f9f9f9;
    z-index: 1000;
    background-color: #0c1a6c;
    font-weight: 500;
    cursor: pointer;
    font-weight: 500;
    transition: 0.2s;

    &:hover {
        background-color: #08124d;
    }
`;