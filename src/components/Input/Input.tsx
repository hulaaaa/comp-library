import React, { useState } from 'react';
import './Input.css';
import { LuEye, LuEyeClosed } from 'react-icons/lu';
import { AiOutlineClose } from 'react-icons/ai';

type InputProps = {
  type?: 'text' | 'password' | 'number';
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  clearable?: boolean;
};

export const Input: React.FC<InputProps> = ({
  type = 'text',
  value,
  onChange,
  placeholder,
  clearable = false,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const currentType = type === 'password' && isPasswordVisible ? 'text' : type;
    
  const isClearable = clearable && value.length > 0;
  const handleClear = (e: React.MouseEvent<HTMLButtonElement>) => {
    const syntheticEvent = {
      target: { ...e.target, value: '' },
    } as unknown as React.ChangeEvent<HTMLInputElement>;
    onChange(syntheticEvent);
  };

  
  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  return (
    <div className="input-wrapper">
      <input
        type={currentType}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="input-field"
      />
      
      {isClearable && (
        <button
          type="button"
          className="input-icon clear-icon"
          onClick={handleClear}
        >
          <AiOutlineClose/>
        </button>
      )}


      {type === 'password' && (
        <button
          type="button"
          className="input-icon eye-icon"
          onClick={togglePasswordVisibility}
        >
          {isPasswordVisible ? <LuEye/> : <LuEyeClosed/>}
        </button>
      )}
    </div>
  );
};