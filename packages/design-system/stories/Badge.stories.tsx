import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '../src/components/Badge/Badge';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'success', 'warning', 'danger', 'info'] },
    size: { control: 'select', options: ['sm', 'md'] },
  },
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = { args: { children: 'Default' } };
export const Success: Story = { args: { variant: 'success', children: 'Active' } };
export const Warning: Story = { args: { variant: 'warning', children: 'Pending' } };
export const Danger: Story = { args: { variant: 'danger', children: 'Offline' } };
export const Info: Story = { args: { variant: 'info', children: 'New Match' } };
export const WithDot: Story = { args: { dot: true, variant: 'success', children: 'Online' } };
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Badge variant="default">Default</Badge>
      <Badge variant="success" dot>Online</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="danger">Offline</Badge>
      <Badge variant="info">New Match</Badge>
    </div>
  ),
};
