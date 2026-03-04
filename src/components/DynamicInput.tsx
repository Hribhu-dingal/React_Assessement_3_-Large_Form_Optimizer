import React from 'react'
import type { DynamicInputProps } from '../typescript/interface/dynamicInput.interface'
import { TextField } from '@mui/material'

const DynamicInput: React.FC<DynamicInputProps> = ({label,name,placeholder,onChange,onBlur,error}) => {
  return (
    <TextField
      variant='outlined'
        label={label}
        name={name}
        placeholder= {placeholder}
        onChange={onChange}
        onBlur={onBlur}
        error={!!error}
        helperText={error}
        sx={{   "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
                backgroundColor: "white",
                overflow: "hidden",
              }}}
        />

  )
}

export default DynamicInput