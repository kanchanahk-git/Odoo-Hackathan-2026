import React from 'react';

const Modal = ({ open, children }) => !open ? null : <div>{children}</div>;

export default Modal;
