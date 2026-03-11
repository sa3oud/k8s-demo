import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const SkillMatch: Story = {
  args: {
    variant: 'romantic',
    glyph: '◈',
    label: 'New Skill Match',
    children: 'A woodworker in Amsterdam Noord wants to trade shop time for UI Design.',
  },
};

export const StudioShare: Story = {
  args: {
    variant: 'tandem',
    glyph: '△',
    label: 'Studio Space',
    children: 'Local pottery studio has an open wheel this Saturday. Borrow for 2 hours?',
  },
};

export const Collaboration: Story = {
  args: {
    variant: 'collab',
    glyph: '⬡',
    label: 'Project Invite',
    children: 'Join "The Green Bench" project. Seeking: Tool lending and hands-on help.',
  },
};

export const Interactive: Story = {
  args: {
    variant: 'gold',
    glyph: '✦',
    label: 'Premium Access',
    children: 'Click to unlock the Fortuna tier and see all nearby tool owners.',
    onClick: () => alert('Welcome to the Fortuna Tier!'),
  },
};
