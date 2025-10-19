 import * as React from 'react';
 import styled from '@emotion/styled';
const CardView = styled.div(
  {
    width: '300px',
    height: '200px',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
  },
  props => ({ backgroundColor: props.color })
)

const Image = styled.img(
    {
        height: '150px',
    }
)

export interface CardProps {
    img: string;
    word: string;
    color: string;
}
export const Card = (attrs: { display: CardProps, onClick: () => void, showWord: boolean}) => {
    return (
        <CardView
            color={attrs.display.color}
            onClick={attrs.onClick}>
                {attrs.showWord ? <div>{attrs.display.word}</div> : <Image src={attrs.display.img} />}
        </CardView>);
}

