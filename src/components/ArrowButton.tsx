 import * as React from 'react';
 import styled from '@emotion/styled';

const Button = styled.button(
  {
    margin: '0 20px',
    width: '50px',
    height: '50px',
    borderRadius: '25px',
    border: 'none',
    backgroundColor: '#ccc',
    cursor: 'pointer',
    fontSize: '18px',
    fontWeight: 'bold',
  },
)

export const ArrowButton = (attrs: { left: boolean, onClick: () => void}) => {
    return <Button onClick={attrs.onClick}>{attrs.left ? "←" : "→"}</Button>;
}