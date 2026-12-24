import { useNavigate } from 'react-router-dom';

/** 앱 안에서 이동해 온 기록이 있으면 뒤로, 링크로 바로 들어왔으면 fallback 화면으로 간다 */
const useGoBack = (fallback = '/') => {
  const navigate = useNavigate();
  return () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate(fallback, { replace: true });
  };
};

export default useGoBack;
