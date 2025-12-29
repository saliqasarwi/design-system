import './Button.css';  
type Variant = 'primary' | 'secondary' | 'text';
type Size = 'small' | 'medium' | 'large';
type Color = 'blue' | 'green' | 'red';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  color?: Color;
  children: React.ReactNode;
}

const colorMap: Record<Color, string> = {
  blue: '#3b82f6',   
  green: '#22c55e',  
  red: '#ef4444',   
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  color = 'blue',
  children,
  className,
  ...props
}) => {
  const baseColor = colorMap[color];

  const classes = `
    button
    button--${variant}
    button--${size}
    ${className || ''}
  `.trim();

  const style = variant === 'primary' || variant === 'secondary'
    ? { '--button-color': baseColor } as React.CSSProperties
    : undefined;

  return (
    <button className={classes} style={style} {...props}>
      {children}
    </button>
  );
};