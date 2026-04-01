'use client';

import { useState } from 'react';
import InputSection from '@/components/InputSection';
import ProposalPreview from '@/components/ProposalPreview';
import PromptCustomizer from '@/components/PromptCustomizer';

export default function Home() {
  const [state, setState] = useState<'input' | 'loading' | 'preview'>('input');
  const [currentUrl, setCurrentUrl] = useState('');
  const [proposal, setProposal] = useState('');
  const [error, setError] = useState('');
  const [customPrompt, setCustomPrompt] = useState<string | undefined>();

  const handleGenerate = async (url: string, length: 'short' | 'medium' | 'long') => {
    setState('loading');
    setError('');
    setCurrentUrl(url);

    try {
      // 임시 모의 데이터 (API 연결 전)
      await new Promise(resolve => setTimeout(resolve, 2000));

      const mockProposals = {
        short: `${url}에 대한 제안서

핵심 내용:
- 해당 웹사이트의 주요 정보와 목표를 파악했습니다.
- 사용자 경험과 콘텐츠 구조가 명확합니다.
- 개선 가능한 영역을 식별했습니다.

권장사항:
1. UI/UX 최적화 검토
2. 콘텐츠 체계 재정렬
3. 성능 개선 실행

결론:
제시된 방향으로 진행하면 사용자 만족도를 높일 수 있습니다.`,

        medium: `${url}에 대한 종합 제안서

1. 현황 분석
해당 웹사이트는 다음과 같은 특징을 가지고 있습니다:
- 명확한 정보 구조
- 사용자 중심의 디자인
- 효과적인 네비게이션

2. 강점
- 직관적인 인터페이스
- 일관된 브랜드 아이덴티티
- 반응형 디자인 지원

3. 개선 영역
- 페이지 로딩 속도 최적화
- 접근성 개선 (WCAG 준수)
- 모바일 경험 강화
- 콘텐츠 업데이트 주기 개선

4. 기술적 권장사항
- 이미지 최적화 및 CDN 활용
- 캐싱 전략 수립
- SEO 최적화

5. 콘텐츠 전략
- 사용자 페르소나 재정의
- 콘텐츠 달력 수립
- 멀티채널 콘텐츠 제공

결론:
위의 권장사항을 단계적으로 실행하면, 사용자 만족도와 비즈니스 성과를 동시에 향상시킬 수 있습니다.`,

        long: `${url}에 대한 상세 컨설팅 제안서

[Executive Summary]
본 문서는 해당 웹사이트의 현황 분석 및 개선 방안을 제시합니다.

[1부] 현황 분석
1.1 기술 스택 분석
- 사용 기술 파악
- 성능 메트릭 검토
- 보안 수준 평가

1.2 사용자 경험 분석
- 정보 아키텍처 검토
- 네비게이션 구조 분석
- 접근성 감시

1.3 마케팅 측면
- SEO 현황
- 콘텐츠 전략
- 소셜 미디어 연동

[2부] 강점과 약점
강점:
- 명확한 비즈니스 목표 달성
- 사용자 친화적 인터페이스
- 모바일 최적화
- 일관된 브랜드 메시지

약점:
- 로딩 속도 개선 필요
- 접근성 표준 미충족
- 콘텐츠 업데이트 주기 부족
- 데이터 분석 기능 부족

[3부] 개선 로드맵
단계 1 (1-3개월): 긴급 개선
- 페이지 속도 최적화
- 보안 업그레이드
- 기본 접근성 개선

단계 2 (3-6개월): 기능 강화
- 사용자 분석 도구 도입
- 콘텐츠 관리 시스템 개선
- 검색 기능 강화

단계 3 (6-12개월): 전략적 확장
- AI 기반 개인화
- 고급 분석 대시보드
- 멀티언어 지원

[4부] 기술 권장사항
아키텍처:
- 마이크로서비스 고려
- API 기반 구조
- 클라우드 인프라 활용

개발:
- 자동화 테스트 도입
- CI/CD 파이프라인
- 모니터링 시스템

[5부] 예상 효과
- 사용자 만족도: +35%
- 전환율: +25%
- 운영 비용: -20%
- 브랜드 인지도: +40%

[결론]
제시된 전략을 체계적으로 추진하면, 디지털 경쟁력을 크게 강화할 수 있습니다.`
      };

      const proposal = mockProposals[length];
      setProposal(proposal);
      setState('preview');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setState('input');
    }
  };

  const handleBack = () => {
    setState('input');
    setProposal('');
    setCurrentUrl('');
  };

  return (
    <main className="flex-1 flex items-center justify-center py-12">
      {state === 'input' && (
        <div className="w-full max-w-2xl mx-auto px-4 space-y-6">
          <InputSection onGenerate={handleGenerate} isLoading={false} />
          <div className="max-w-2xl mx-auto">
            <PromptCustomizer
              onCustomPromptChange={setCustomPrompt}
              isLoading={false}
            />
          </div>
        </div>
      )}
      {state === 'loading' && (
        <div className="flex flex-col items-center justify-center gap-4">
          <svg className="animate-spin h-12 w-12 text-gray-800" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-gray-600 text-lg">Generating proposal...</p>
        </div>
      )}
      {state === 'preview' && (
        <ProposalPreview content={proposal} url={currentUrl} onBack={handleBack} />
      )}
      {error && (
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={handleBack}
            className="px-4 py-2 bg-gray-800 text-white rounded-lg"
          >
            Try Again
          </button>
        </div>
      )}
    </main>
  );
}
