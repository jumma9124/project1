import React from 'react';

/** 화면을 그리다 오류가 나도 흰 화면 대신 안내를 보여준다 */
class ErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  // 뒤로 가기 등으로 다른 화면에 가면 다시 그려 본다
  retry = () => this.setState({ failed: false });

  componentDidMount() {
    window.addEventListener('hashchange', this.retry);
  }

  componentWillUnmount() {
    window.removeEventListener('hashchange', this.retry);
  }

  componentDidCatch(error) {
    console.error('화면 오류:', error);
  }

  goHome = () => {
    window.location.hash = '#/';
    window.location.reload();
  };

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div role="alert" className="min-h-screen bg-[#FFF8F0] flex flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-lg text-[#3E2C1C]">화면을 열지 못했어요.</p>
        <p className="text-sm text-[#5B4F43]">인터넷 연결을 확인하고 다시 눌러 주세요.</p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 rounded-full bg-[#FFD89D] text-[#3E2C1C] text-base"
        >
          다시 열기
        </button>
        <button onClick={this.goHome} className="text-sm text-[#B45309] underline underline-offset-4">
          처음 화면으로
        </button>
      </div>
    );
  }
}

export default ErrorBoundary;
