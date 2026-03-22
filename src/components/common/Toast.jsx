import { useSelector } from 'react-redux';

export default function Toast() {
  const { toastMessage, toastVisible } = useSelector((state) => state.ui);

  return (
    <div className={`toast${toastVisible ? ' show' : ''}`}>
      {toastMessage}
    </div>
  );
}
