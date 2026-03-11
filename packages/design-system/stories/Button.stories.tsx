import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../src/components/Button/Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button', component: Button, tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: 'primary', children: 'Button' } };
export const Secondary: Story = { args: { variant: 'secondary', children: 'Button' } };
export const Ghost: Story = { args: { variant: 'ghost', children: 'Button' } };
export const Danger: Story = { args: { variant: 'danger', children: 'Delete' } };
export const Small: Story = { args: { size: 'sm', children: 'Small' } };
export const Large: Story = { args: { size: 'lg', children: 'Large' } };
export const Loading: Story = { args: { isLoading: true, children: 'Loading...' } };
export const Disabled: Story = { args: { disabled: true, children: 'Disabled' } };
export const FullWidth: Story = { args: { fullWidth: true, children: 'Full Width Button' } };
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="danger">Danger</Button>
    </div>
  ),
};
