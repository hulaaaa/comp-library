import type { Meta, StoryObj } from '@storybook/react';
import { useState, useCallback, type FC } from 'react';
import '../../components/Toast/Toast.css';
import { Toast } from '../../components/Toast/Toast';


type ToastMessage = {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration: number;
  showCloseButton: boolean;
};



const ToastManager: FC<Story['args']> = (args) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const showToast = () => {
    const newToast: ToastMessage = {
      id: Date.now(),
      message: args?.message ?? 'This is toast message',
      type: args?.type ?? 'info',
      duration: args?.duration ?? 3000,
      showCloseButton: args?.showCloseButton ?? true,
    };
    setToasts((prev) => [...prev, newToast]);
  };

  const handleClose = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <div>
      <p>Press the button to show the toast</p>
      <p>Configure props in Controls</p>
      <button onClick={showToast}>Show Toast</button>
      
      <div className="toast-container">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            duration={toast.duration}
            showCloseButton={toast.showCloseButton}
            onClose={() => handleClose(toast.id)}
          />
        ))}
      </div>
    </div>
  );
};


const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  render: (args) => <ToastManager {...args} />,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    message: { control: 'text' },
    type: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
    },
    duration: { control: 'number' },
    showCloseButton: { control: 'boolean' },
  },
  args: {
    message: 'Default toast message',
    type: 'info',
    duration: 3000,
    showCloseButton: true
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    message: 'Success',
    type: 'success'
  }
};

export const Error: Story = {
  args: {
    message: 'Error',
    type: 'error'
  }
};

export const Warning: Story = {
  args: {
    message: 'Warning, check your data',
    type: 'warning'
  }
};


export const LongDuration: Story = {
  args: {
    message: 'I will stay for 10 seconds',
    type: 'info',
    duration: 10000
  }
};

export const ManualDismissOnly: Story = {
  args: {
    message: 'I will not disappear until Im locked up',
    type: 'info',
    duration: 0
  }
};

export const NoCloseButton: Story = {
  args: {
    message: 'I don\'t have Х button',
    type: 'info',
    duration: 4000,
    showCloseButton: false
  }
};