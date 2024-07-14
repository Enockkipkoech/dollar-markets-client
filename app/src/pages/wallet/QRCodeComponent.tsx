import React from 'react';
import QRCode from 'react-qr-code';

const QRCodeComponent: React.FC<{ value: string }> = ({ value }) => {
  return (
    <div style={{ height: 'auto', margin: '0 auto', maxWidth: 300 }}>
      <QRCode
        size={256}
        style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
        value={value}
        viewBox="0 0 256 256"
      />
    </div>
  );
};

export default QRCodeComponent;
