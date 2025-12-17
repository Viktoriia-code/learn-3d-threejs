import React from 'react'
import styled from 'styled-components'
import Carousel from '../Carousel'
import Button from '../Button'

const Section = styled.section`
  min-height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
`

const Container = styled.div`
  width: 80%;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 70em) {
    width: 85%;
  }

  @media (max-width: 64em) {
    width: 100%;
    flex-direction: column;
    &>*:last-child {
      width: 80%;
  }

  @media (max-width: 40em) {
    &>*:last-child {
      width: 90%;
  }
`

const Box = styled.div`
  width: 50%;
  height: 100%;
  min-height: 60vh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 1rem;

  @media (max-width: 40em) {
    min-height: 50vh;
  }
`

const Title = styled.h2`
  font-size: ${(props) => props.theme.fontxxl};
  color: ${(props) => props.theme.text};
  align-self: flex-start;
  margin: 0 auto;

  @media (max-width: 64em) {
    width: 100%;
    text-align: center;
  }
  @media (max-width: 40em) {
    font-size: ${(props) => props.theme.fontxl};
  }
  @media (max-width: 30em) {
    font-size: ${(props) => props.theme.fontlg};
  }
`

const SubText = styled.p`
  font-size: ${(props) => props.theme.fontlg};
  color: ${(props) => props.theme.text};
  align-self: flex-start;
  margin: 0.5rem auto;
  font-weight: 400;

  @media (max-width: 64em) {
    width: 100%;
    text-align: center;
    font-size: ${(props) => props.theme.fontmd};
  }
  @media (max-width: 40em) {
    font-size: ${(props) => props.theme.fontmd};
  }
  @media (max-width: 30em) {
    font-size: ${(props) => props.theme.fontsm};
  }
`

const ButtonContainer = styled.div`
  width: 100%;
  margin: 0 auto;
  align-self: flex-start;
  display: flex;

  @media (max-width: 64em) {
    width: 100%;
    button {
      margin: 0 auto;
    }
  }
`


const About = () => {
  return (
    <Section id="about">
      <Container>
        <Box>
          <Carousel />
        </Box>
        <Box>
          <Title>
            Welcome to the future of web 3D experiences!
          </Title>
          <SubText>
            Three.js provides the most advanced, easy-to-use library for creating interactive 3D graphics and animations directly in the browser.
          </SubText>
          <SubText>
            Developers and designers worldwide use Three.js to build stunning websites, immersive visualizations, and interactive applications, delivering rich experiences while keeping performance and accessibility in mind.
          </SubText>
          <SubText>
            Companies, educational platforms, and creative professionals rely on Three.js to bring complex 3D ideas to life, making web content more engaging, interactive, and visually impressive.
          </SubText>
          <ButtonContainer>
            <Button text="Official website" link="https://threejs.org" />
          </ButtonContainer>
        </Box>
      </Container>
    </Section>
  )
}

export default About