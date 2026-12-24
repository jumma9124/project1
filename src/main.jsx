import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// 새 버전이 배포되면 예전 화면 파일이 사라진다. 열려 있던 탭은 한 번 새로고침해 새 버전을 받는다
window.addEventListener('vite:preloadError', (event) => {
  try {
    const last = Number(sessionStorage.getItem('reloaded-at'));
    if (Date.now() - last < 60_000) return;
    sessionStorage.setItem('reloaded-at', String(Date.now()));
  } catch {
    return;
  }
  event.preventDefault();
  window.location.reload();
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
