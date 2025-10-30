import type { Meta, StoryObj } from '@storybook/react';
import { useState, type FC } from 'react';
import { Input } from '../../components/Input/Input';
import '../../components/Input/Input.css';



const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['text', 'password', 'number'] },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    clearable: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const InputWithState: FC<Story['args']> = (args) => {
  const [value, setValue] = useState(args?.value || '');
  return (
    <Input
      {...args}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};



export const Text: Story = {
  render: (args) => <InputWithState {...args} />,
  args: {
    type: 'text',
    placeholder: 'Enter text',
    value: '',
    clearable: false,
  },
};



export const Password: Story = {
  render: (args) => <InputWithState {...args} />,
  args: {
    type: 'password',
    placeholder: 'Enter password',
    value: 'secret123',
    clearable: false,
  },
};


export const Clearable: Story = {
  render: (args) => <InputWithState {...args} />,
  args: {
    type: 'text',
    placeholder: 'Try typing',
    value: 'Some text',
    clearable: true,
  },
};


export const Number: Story = {
  render: (args) => <InputWithState {...args} />,
  args: {
    type: 'number',
    placeholder: 'Enter number',
    value: '123',
    clearable: true,
  },
};


export const PasswordWithClearable: Story = {
  render: (args) => <InputWithState {...args} />,
  args: {
    type: 'password',
    placeholder: 'Enter password',
    value: 'AStrongPassword',
    clearable: true,
  },
};