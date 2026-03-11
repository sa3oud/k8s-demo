import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from '../src/components/Avatar/Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    variant: { control: 'select', options: ['default', 'romantic', 'collab', 'tandem'] },
  },
};
export default meta;
type Story = StoryObj<typeof Avatar>;

export const Default: Story = { args: { name: 'Saad Sahmad' } };
export const WithImage: Story = { args: { src: 'https://i.pravatar.cc/150?img=3', name: 'Saad Sahmad' } };
export const Romantic: Story = { args: { variant: 'romantic', name: 'Saad Sahmad' } };
export const Collab: Story = { args: { variant: 'collab', name: 'Saad Sahmad' } };
export const Tandem: Story = { args: { variant: 'tandem', name: 'Saad Sahmad' } };
export const WithGlyph: Story = { args: { glyph: '♥', variant: 'romantic' } };
export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Avatar size="xs" name="Saad Sahmad" />
      <Avatar size="sm" name="Saad Sahmad" />
      <Avatar size="md" name="Saad Sahmad" />
      <Avatar size="lg" name="Saad Sahmad" />
      <Avatar size="xl" name="Saad Sahmad" />
    </div>
  ),
};
