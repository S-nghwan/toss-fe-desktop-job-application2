import { css } from '@emotion/react';
import { Stack } from '@toss/emotion-utils';
import { ui } from 'lib/ui';
import { MouseEventHandler, ReactNode } from 'react';

import { Form } from "../types/form";

type Props = {
  form: Form;
  onAddExperience: () => void;
  onRemoveExperience: (index: number) => void;
  onSelectSection: (index: number) => void;
  onSelectExperience: (index: number) => void;
};

export function Preview({ form, onAddExperience, onRemoveExperience, onSelectSection, onSelectExperience }: Props) {
  
  return (
    <Stack gutter={20} align="stretch" aria-label="preview">
      <Section title={<SectionTitle>기본 정보</SectionTitle>}>
        <SectionBody focused={true} onClick={()=>{onSelectSection(1)}}>
          <table
            css={css`
              th {
                vertical-align: top;
                width: 140px;
              }
              td {
                word-break: break-word;
                white-space: pre-wrap;
                width: auto;
              }
            `}
          >
            <tbody>
              <tr>
                <th>지원하는 포지션</th>
                <td>{form.jobCatalogId}</td>
              </tr>
              <tr>
                <th>간단한 자기소개</th>
                <td>
                  <p
                    css={css`
                      min-height: 120px;
                    `}
                  >
                    {form.shortIntroduction}
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </SectionBody>
      </Section>
      <Section title={<SectionTitle>직무 관련 경험</SectionTitle>}>
        <Stack gutter={10} align="stretch">

        {form.relatedExperiences.map((item,index) => (
          <SectionBody
            key={'exprience_'+index}
            focused={false}
            onClick={()=>{onSelectSection(2); onSelectExperience(index);}}
          >
            <table
              aria-label="관련 경험1"
              css={css`
                th {
                  vertical-align: top;
                  width: 140px;
                }
                td {
                  white-space: pre-wrap;
                  width: auto;
                }
              `}
            >
              <tbody>
                <tr>
                  <th
                    css={css`
                      vertical-align: middle !important;
                    `}
                  >
                    관련 경험 {index+1}
                  </th>
                  <td
                    css={css`
                      text-align: right;
                    `}
                  >
                    <ui.Button aria-label="1번째 관련 경험 삭제"
                              size="small"
                              onClick={()=>{onRemoveExperience(index)}}>
                      삭제
                    </ui.Button>
                  </td>
                </tr>
                <tr>
                  <th>제목</th>
                  <td>{item.title}</td>
                </tr>
                <tr>
                  <th>기간 </th>
                  <td>{item.period}</td>
                </tr>
              </tbody>
            </table>
          </SectionBody>
        ))}

          {1 == 1 && form.relatedExperiences.length <3 &&
            <ui.Button aria-label="관련 경험 추가"
                      variant="primary"
                      onClick={onAddExperience}
            >
              추가
            </ui.Button>
          }
        </Stack>
      </Section>
    </Stack>
  );
}

export function Section({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <Stack gutter={10} align="stretch">
      {title}
      {children}
    </Stack>
  );
}

export function SectionBody({
  focused,
  children,
  onClick,
}: {
  onClick?: MouseEventHandler<HTMLDivElement>;
  focused?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      onClick={onClick}
      css={css`
        display: flex;
        flex-direction: column;
        align-items: stretch;
        padding: 8px;
        border: 1px solid var(--grey200);
        border-radius: 8px;
        background: var(--color-bg);
        transition:
          background 0.2s ease,
          color 0.1s ease,
          box-shadow 0.2s ease;
        cursor: pointer;
        ${focused ? `box-shadow: inset 0 0 0 2px var(--blue500);` : ''}
      `}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h3>{children}</h3>;
}
