import { css } from '@emotion/react';
import { margin, Stack } from '@toss/emotion-utils';
import { JobCatalog } from 'applyjob/jobcatalog';
import { ReactNode } from 'react';
import { useState } from 'react';

import { Form } from "../types/form";

// 포지션 카테고리
type Position = {
  id: number;
  name: string
};

// 직무 경험
type Experience = {
  title: string;
  period: string;
};

type Props = {
  form: Form;
  selectedSectionIndex: number;
  selectedIndex: number;
  onFieldChange: (id:string, value: string) => void;
  onExperiencesChange: (index: number, next: Experience) => void;
};

export function FormSections({ form, selectedSectionIndex, selectedIndex, onExperiencesChange, onFieldChange }: Props) {
  // 카테고리
  const [category, setCategory] = useState<Position|null>(null);
  // 자기소개
  const [introduction, setIntroduction] = useState('');
  // 직무 경험
  const [experiences, setExperiences] = useState<Experience>({
    title: '',
    period: ''
  })

  // 선택한 직무 경험 CurrentItem 셋팅
  const current = form.relatedExperiences[selectedIndex];
  

  const handleExperience = (idx: number) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { id, value } = e.target; // title | period

    // title | period 아니라면, 셋팅에서 제외
    if (id !== "title" && id !== "period") return;

    const next = {
      ...current,
      [id]: value,
    };
    setExperiences(next);
    onExperiencesChange(selectedIndex, next); // ⭐ 부모로 Experience 객체 전달
  };
  


  return (
    <>
      {/* 기본 정보 영역 */}
      {1 == 1 && (selectedSectionIndex == 0 || selectedSectionIndex == 1)&&
        <Section title={<SectionTitle>기본 정보</SectionTitle>}>
          <Stack gutter={16} align="stretch">
            <Stack gutter={10} align="stretch">
              <label>지원하는 포지션</label>
              {/* 카테고리 영역 */}
              <JobCatalog
                selected={category}
                onSelect={(value) => {setCategory; onFieldChange('jobCatalogId', value)}}
              />
            </Stack>
            <Stack gutter={10} align="stretch">
              <label htmlFor="introduction">간단한 자기소개</label>
              {/* 자기소개 입력란 */}
              <textarea id="introduction"
                        value={introduction}
                        onChange={(e) => {setIntroduction(e.target.value); onFieldChange("shortIntroduction", e.target.value);}}
                        /* onChange={(e) => {console.log('자기소개: ', e.target.value) ;setIntroduction(e.target.value);}} */
                        rows={10} />
              { introduction.length <= 300 && 
                <Stack.Horizontal>{introduction.length} / 300</Stack.Horizontal>
              }
              { introduction.length > 300 && 
                <Stack.Horizontal>300자 이내로 입력해주세요.</Stack.Horizontal>
              }
            </Stack>
          </Stack>
        </Section>
      }

      {/* 직무 관련 경험 영역 */}
      { 1 == 1 && (selectedSectionIndex == 0 || selectedSectionIndex == 2) &&
        <Section title={<SectionTitle>직무 관련 경험</SectionTitle>}>
          <Stack gutter={10}>
            <Stack gutter={0}>
              <label htmlFor="title">제목</label>
              <input id="title"
                    value={current?.title ?? ""}
                    onChange={handleExperience(0)}
                    />
            </Stack>
            <Stack gutter={0}>
              <label htmlFor="period">기간</label>
              <input id="period"
                    value={current?.period ?? ""}
                    onChange={handleExperience(0)}
                    />
            </Stack>
          </Stack>
        </Section>
      }
    </>
  );
}

function Section({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div
      css={css`
        padding-top: 16px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
      `}
    >
      {title}
      {children}
    </div>
  );
}
function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <>
      <h3 aria-label={`${children} 섹션`}>{children}</h3>
      <hr css={margin({ top: 6, bottom: 16 })} />
    </>
  );
}
