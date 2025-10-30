import type { Meta, StoryObj } from '@storybook/react';
import { useState, type FC } from 'react';
import '../../components/SidebarMenu/SidebarMenu.css';
import { SidebarMenu, type MenuItemType } from '../../components/SidebarMenu/SidebarMenu';

const SidebarManager: FC<Story['args']> = args => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <p>Press the button to open the menu</p>
      <p>Check out the animation, background click, and accordion</p>
      <button onClick={() => setIsOpen(true)}>Open Sidebar</button>
      <SidebarMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        menuItems={args?.menuItems ?? []}
      />
    </div>
  );
};

const oneLevelItems: MenuItemType[] = [
  { name: 'Item1', path: '/item1' },
  { name: 'Item2', path: '/item2' },
  { name: 'Item3', path: '/item3' }
];

const twoLevelItems: MenuItemType[] = [
  { name: 'Item4', path: '/item4' },
  {
    name: 'Item5-7',
    children: [
      { name: 'Item5', path: '/list5' },
      { name: 'Item6', path: '/list6' },
      { name: 'Item7', path: '/list7' },
    ]
  }
];


const meta: Meta<typeof SidebarMenu> = {
  title: 'Components/SidebarMenu',
  component: SidebarMenu,
  render: args => <SidebarManager {...args} />,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    menuItems: { control: false },
    isOpen: { control: false },
    onClose: { control: false }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const OneLevelMenu: Story = {
  args: { menuItems: oneLevelItems }
};

export const TwoLevelNestedMenu: Story = {
  args: { menuItems: twoLevelItems }
};