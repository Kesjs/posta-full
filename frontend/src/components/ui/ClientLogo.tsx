import React from 'react';

interface ClientLogoProps {
  name: string;
  className?: string;
}

export const ClientLogo: React.FC<ClientLogoProps> = ({ name, className = '' }) => {
  // Generate a consistent color based on the company name
  const stringToColor = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = hash % 360;
    return `hsl(${hue}, 70%, 60%)`;
  };

  const bgColor = stringToColor(name);
  const textColor = '#ffffff';
  const initials = name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);

  return (
    <div 
      className={`flex items-center justify-center rounded-lg ${className}`}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        width: '120px',
        height: '60px',
        fontSize: '16px',
        fontWeight: 'bold'
      }}
      title={name}
    >
      {initials}
    </div>
  );
};
