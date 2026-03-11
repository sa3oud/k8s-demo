import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const ActiveMaker: Story = { args: { initials: 'JD', size: 'lg', status: 'online' } };
export const StudioOwner: Story = { args: { initials: 'MK', size: 'lg', status: 'away', glyph: '△' } };
export const Anonymous: Story = { args: { size: 'xl', glyph: '◉' } };

export const CommunityList: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Avatar initials="ML" size="sm" status="online" />
      <Avatar initials="BT" size="md" status="online" />
      <Avatar initials="KC" size="lg" status="away" />
      <Avatar initials="AA" size="xl" status="offline" />
    </div>
  ),
};
