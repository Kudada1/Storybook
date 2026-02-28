import React from 'react';
import styled from 'styled-components';
import { CardProps as ExternalCardProps } from './Card.types';

const StyledButton = styled.button<{ disabled?: boolean }>`
  padding: 10px 20px;
  font-size: 16px;
  border: none;
  border-radius: 4px;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  background-color: ${({ disabled }) => (disabled ? '#ccc' : '#007BFF')};
  color: white;
  transition: background-color 0.3s;

  &:hover {
    background-color: ${({ disabled }) => (disabled ? '#ccc' : '#0056b3')};
  }

  @media (max-width: 768px) {
    font-size: 14px;
    padding: 8px 16px;
  }
`;

export interface CardProps {
  title: string;
  content: string;
  footer?: string;
  disabled?: boolean; // Add the disabled prop
}

const Card: React.FC<CardProps> = ({ title, content, footer, disabled = false }) => {
  return (
    <div
      style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
        maxWidth: '300px',
        backgroundColor: disabled ? '#f0f0f0' : 'white', // Greyed-out background when disabled
        cursor: disabled ? 'not-allowed' : 'pointer', // Not-allowed cursor when disabled
        opacity: disabled ? 0.6 : 1, // Reduce opacity when disabled
        pointerEvents: disabled ? 'none' : 'auto', // Disable interactions when disabled
      }}
    >
      <h2>{title}</h2>
      <p>{content}</p>
      {footer && <footer>{footer}</footer>}
    </div>
  );
};

export default Card;