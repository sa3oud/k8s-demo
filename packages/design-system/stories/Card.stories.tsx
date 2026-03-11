import type { Meta, StoryObj } from '@storybook/react';
import { Card } from '../src/components/Card/Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'elevated', 'romantic', 'collab', 'tandem'] },
  },
};
export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = { args: { children: 'Default card content' } };
export const Elevated: Story = { args: { variant: 'elevated', children: 'Elevated card' } };
export const Romantic: Story = { args: { variant: 'romantic', glyph: '♥', label: 'Match', children: 'Someone who shares your vibe' } };
export const Collab: Story = { args: { variant: 'collab', glyph: '⚡', label: 'Collab', children: 'Looking for a developer to join the project' } };
export const Tandem: Story = { args: { variant: 'tandem', glyph: '⟳', label: 'Tandem', children: 'Skill exchange: React for Guitar lessons' } };
export const EventCard: Story = { args: { variant: 'elevated', glyph: '📍', label: 'Amsterdam', children: 'Creative Meetup — Saturday March 8, 20:00' } };
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Card variant="romantic" glyph="♥" label="Match">Someone who shares your vibe</Card>
      <Card variant="collab" glyph="⚡" label="Collab">Looking for a developer</Card>
      <Card variant="tandem" glyph="⟳" label="Tandem">Skill exchange opportunity</Card>
    </div>
  ),
};
