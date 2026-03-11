import type { Meta, StoryObj } from '@storybook/react';
import { Chip } from './Chip';

const meta: Meta<typeof Chip> = {
  title: 'Components/Chip',
  component: Chip,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Chip>;

export const SkillTag: Story = { args: { label: 'Woodworking', variant: 'romantic', active: true } };
export const ToolTag: Story = { args: { label: '3D Printer', variant: 'tandem', active: true } };
export const NeedTag: Story = { args: { label: 'Seeking Studio', variant: 'collab', active: true } };
export const PremiumTag: Story = { args: { label: 'Fortuna Member', variant: 'gold', active: true, glyph: '✦' } };

export const SelectionGroup: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      <Chip label="React" active />
      <Chip label="Welding" variant="romantic" active />
      <Chip label="Photography" variant="tandem" active />
      <Chip label="Borrowed Drill" onRemove={() => {}} />
    </div>
  ),
};
