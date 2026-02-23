import React from 'react';

// CSS untuk styling input field agar serasi dengan tema
const inputStyle = {
  background: 'rgba(255, 255, 255, 0.1)',
  border: '1px solid #4cc9f0',
  color: '#fff',
  padding: '0.5rem',
  borderRadius: '5px',
  width: '100%',
  fontSize: 'inherit',
  fontFamily: 'inherit',
};

const EditableField = ({ isEditing, value, onChange, tag = 'p' }) => {
  const Tag = tag;

  if (isEditing) {
    return (
      <input
        type="text"
        value={value}
        onChange={onChange}
        style={inputStyle}
      />
    );
  }

  return <Tag>{value}</Tag>;
};

export default EditableField;
