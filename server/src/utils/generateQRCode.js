import QRCode from 'qrcode';

const generateQR = async (data) => {
  try {
    const code = await QRCode.toDataURL(data);
    return code;
  } catch (e) {
    console.error(e);
    throw e;
  }
};

export default generateQR;