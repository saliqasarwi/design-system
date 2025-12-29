import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'text'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    color: {
      control: 'select',
      options: ['blue', 'green', 'red'],
    },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: 'Button',
  },
};
export const AllCases: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {(['blue', 'green', 'red'] as const).map((color) => (
        <div key={color}>
          <h3 style={{ textTransform: 'capitalize' }}>{color}</h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {(['primary', 'secondary', 'text'] as const).map((variant) =>
              (['small', 'medium', 'large'] as const).map((size) => (
                <Button key={`${variant}-${size}`} variant={variant} size={size} color={color}>
                  {variant} {size}
                </Button>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  ),
};