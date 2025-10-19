import * as React from 'react';
import styled  from '@emotion/styled';
import { Card, CardProps } from './components/Card';
import { ArrowButton } from './components/ArrowButton';

const Cards = [
    { img: './imgs/apple.png', word: 'Apple', color: '#f6acac' },
    { img: './imgs/banana.png', word: 'Banana', color: '#efb373' },
    { img: './imgs/cat.png', word: 'Cat', color: '#e6e89a' },
    { img: './imgs/dog.png', word: 'Dog', color: '#a5d1e2' },
    { img: './imgs/elephant.png', word: 'Elephant', color: '#abb1df' },
] as CardProps[];

const AppContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background-color: #fff;
`;

const FlexRow = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
`;
const Explain = styled.div`
    margin-bottom: 20px;
    font-size: 18px;
    color: '#333',
`;

export const App = () => {
    const [cardIndex, setCardIndex] = React.useState(0);
    const [showWord, setShowWord] = React.useState(false);
    return (
        <AppContainer>
            <Explain>Click to reveal word!</Explain>
            <FlexRow>
                <ArrowButton left={true} onClick={() => {
                    setCardIndex((prevIndex) => (prevIndex - 1 + Cards.length) % Cards.length);
                }}/>
                <Card 
                    display={Cards[cardIndex] as CardProps}
                    onClick={() => {setShowWord((prev) => !prev);}}
                    showWord={showWord}/>
                <ArrowButton left={false} onClick={() => {
                    setCardIndex((prevIndex) => (prevIndex + 1) % Cards.length);
                }}/>
            </FlexRow>
        </AppContainer>
    );
}