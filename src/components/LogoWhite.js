import React from 'react'
import styled from "styled-components";
import { Link } from "react-router-dom";
import LogoImage from '../assets/logo/threejs-logo.svg';


const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  cursor: pointer;
`;

const LogoImg = styled.img`
  height: ${props => props.theme.navHeight};
  width: 3rem;
  height: auto;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: scale(1.05);
  }
  
  @media (max-width: 64em) {
    width: 16rem;
  }
`;

const Title = styled.h1`
  font-size: ${(props) => props.theme.fontxl};
  color: ${(props) => props.theme.body};
  margin-left: 0.5rem;

  @media (max-width: 64em) {
    font-size: ${(props) => props.theme.fontxl};
  }
`;


const LogoWhite = () => {
  return (
    <Link to="/">
      <LogoContainer>
        <LogoImg src={LogoImage} alt="Logo" />
        <Title>Learn 3D</Title>
      </LogoContainer>
    </Link>
  );
};


export default LogoWhite;