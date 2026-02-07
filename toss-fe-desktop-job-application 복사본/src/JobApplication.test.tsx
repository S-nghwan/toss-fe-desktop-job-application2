import {
  findAllByLabelText,
  findAllByRole,
  findByRole,
  findByText,
  queryByRole,
  queryByText,
  render,
  screen,
} from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { JobApplicationPage } from 'JobApplicationPage';
import { httpClient } from 'lib/httpclient';
import { afterEach, MockInstance, vi } from 'vitest';
import { beforeEach, describe, expect, test } from 'vitest';

let postSpy: MockInstance;

function App() {
  return <JobApplicationPage />;
}

beforeEach(() => {
  const client = httpClient();
  postSpy = vi.spyOn(client, 'post');
});

afterEach(() => {
  postSpy.mockClear();
});

describe('요구사항1: 간단한 자기소개', () => {
  describe('필드 하단에 현재 입력된 글자 수를 표시해주세요.', () => {
    test("현재 입력된 글자 수가 0이면 '0 / 300'이 표시됩니다.", async () => {
      render(<App />);
      expect(await screen.findByText('신규 지원하기')).toBeInTheDocument();
      expect(screen.queryByText('0 / 300')).toBeInTheDocument();
    });
    test("안녕하세요를 입력하면 '5 / 300'이 표시됩니다.", async () => {
      render(<App />);
      expect(await screen.findByText('신규 지원하기')).toBeInTheDocument();
      await userEvent.type(screen.getByLabelText('간단한 자기소개'), '안녕하세요');
      expect(screen.queryByText('5 / 300')).toBeInTheDocument();
    });
  });
  test('최대 글자수보다 많이 입력되면 입력 필드에 에러를 표시해주세요.', async () => {
    render(<App />);
    expect(await screen.findByText('신규 지원하기')).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('간단한 자기소개'), 'a'.repeat(301));
    expect(screen.queryByText('300자 이내로 입력해주세요.')).toBeInTheDocument();
  });
});

describe('요구사항2: 지원하는 포지션', () => {
  test('제공된 컴포넌트를 이용해 포지션을 선택할 수 있는 컴포넌트를 만들어주세요.', async () => {
    render(<App />);
    await userEvent.type(await screen.findByLabelText('간단한 자기소개'), '안녕하세요');
    const $list = await screen.findByLabelText('job catalog list');
    expect($list).toBeInTheDocument();

    await userEvent.click(await findByRole($list, 'button', { name: 'Server Developer' }));

    const $pressed = await findAllByRole($list, 'button', { pressed: true });

    expect($pressed.map((s) => s.textContent).join('')).toBe('Server Developer');
  });
  test('포지션 목록에서 하나의 포지션만 선택할 수 있어요.', async () => {
    render(<App />);
    await userEvent.type(await screen.findByLabelText('간단한 자기소개'), '안녕하세요');
    const $list = await screen.findByLabelText('job catalog list');
    expect($list).toBeInTheDocument();

    await userEvent.click(await findByRole($list, 'button', { name: 'Frontend Developer' }));
    const $pressed1 = await findAllByRole($list, 'button', { pressed: true });
    expect($pressed1.map((s) => s.textContent).join('')).toBe('Frontend Developer');

    await userEvent.click(await findByRole($list, 'button', { name: 'Server Developer' }));
    const $pressed2 = await findAllByRole($list, 'button', { pressed: true });
    expect($pressed2.map((s) => s.textContent).join('')).toBe('Server Developer');
  });
});

describe('요구사항3: 미리보기', () => {
  test('미리보기가 표시된다.', async () => {
    render(<App />);
    expect(await screen.findByLabelText('preview')).toBeInTheDocument();
  });
  test('제공된 미리보기 컴포넌트를 이용해 우측에서 입력한 내용이 변경될 때마다 좌측 미리보기에 반영해주세요.', async () => {
    render(<App />);
    await userEvent.type(await screen.findByLabelText('간단한 자기소개'), '안녕하세요');
    const $preview = await screen.findByLabelText('preview');
    expect(await findByText($preview, '안녕하세요')).toBeInTheDocument();
  });
  test('미리보기를 최소 200ms 마다 갱신해주세요.', async () => {
    render(<App />);
    await userEvent.type(await screen.findByLabelText('간단한 자기소개'), '안녕하세요');
    const $preview = await screen.findByLabelText('preview');
    expect(await findByText($preview, '안녕하세요')).toBeInTheDocument();
    const begin = new Date();
    await userEvent.type(await screen.findByLabelText('간단한 자기소개'), ' 200ms가 초과했어요.');
    expect(await findByText($preview, '안녕하세요 200ms가 초과했어요.')).toBeInTheDocument();
    expect(new Date().getTime() - begin.getTime()).toBeGreaterThanOrEqual(200 * 0.9); // 10% margin of error
  });

  test('미리보기 기본 정보 섹션을 클릭하면 우측에 이에 해당하는 섹션만 나타난다.', async () => {
    render(<App />);
    const $preview = await screen.findByLabelText('preview');
    await userEvent.click(await findByText($preview, '지원하는 포지션'));
    expect(await screen.findByLabelText('기본 정보 섹션')).toBeInTheDocument();
    expect(screen.queryByLabelText('직무 관련 경험 섹션')).not.toBeInTheDocument();
  });
  test('미리보기 직무 관련 경험 섹션을 클릭하면 우측에 이에 해당하는 섹션만 나타난다.', async () => {
    render(<App />);
    const $preview = await screen.findByLabelText('preview');
    await userEvent.click(await findByText($preview, '관련 경험 1'));
    expect(await screen.findByLabelText('직무 관련 경험 섹션')).toBeInTheDocument();
    expect(screen.queryByLabelText('기본 정보 섹션')).not.toBeInTheDocument();
  });
});

describe('요구사항4: 직무 관련 경험', () => {
  test('직무 관련 경험이 미리보기에 나타난다.', async () => {
    render(<App />);
    const $preview = await screen.findByLabelText('preview');
    expect(await findByText($preview, '직무 관련 경험')).toBeInTheDocument();
    expect(await findAllByLabelText($preview, '관련 경험 1')).toHaveLength(1);
  });

  describe('직무 관련 경험 추가/제거하기', () => {
    test('좌측 미리보기에서 직무 관련 경험 추가 버튼을 클릭하면 직무 관련 경험을 추가해주세요.', async () => {
      render(<App />);
      const $preview = await screen.findByLabelText('preview');
      expect(await findByText($preview, '직무 관련 경험')).toBeInTheDocument();
      expect(await findAllByLabelText($preview, '관련 경험 1')).toHaveLength(1);

      await userEvent.click(await findByRole($preview, 'button', { name: '관련 경험 추가' }));
      expect(await findByText($preview, '관련 경험 2')).toBeInTheDocument();
    });

    test('직무 관련 경험은 최소 1개, 최대 3개까지 입력 가능해요.', async () => {
      render(<App />);
      const $preview = await screen.findByLabelText('preview');
      expect(await findByText($preview, '직무 관련 경험')).toBeInTheDocument();
      expect(await findAllByLabelText($preview, '관련 경험 1')).toHaveLength(1);

      await userEvent.click(await findByRole($preview, 'button', { name: '관련 경험 추가' }), {
        delay: 100,
      });
      await userEvent.click(await findByRole($preview, 'button', { name: '관련 경험 추가' }), {
        delay: 100,
      });
      expect(queryByRole($preview, 'button', { name: '관련 경험 추가' })).not.toBeInTheDocument();
      expect(await findByText($preview, '관련 경험 3')).toBeInTheDocument();
      expect(queryByRole($preview, '관련 경험 4')).not.toBeInTheDocument();
    });

    test('반대로, 삭제 버튼을 클릭하면 해당 직무 관련 경험을 삭제해주세요.', async () => {
      render(<App />);
      const $preview = await screen.findByLabelText('preview');
      expect(await findByText($preview, '직무 관련 경험')).toBeInTheDocument();
      expect(await findAllByLabelText($preview, '관련 경험 1')).toHaveLength(1);

      await userEvent.click(await findByRole($preview, 'button', { name: '관련 경험 추가' }), {
        delay: 100,
      });
      await userEvent.click(await findByRole($preview, 'button', { name: '관련 경험 추가' }), {
        delay: 100,
      });

      await userEvent.click(
        await findByRole($preview, 'button', { name: '3번째 관련 경험 삭제' }),
        {
          delay: 100,
        },
      );
      await userEvent.click(
        await findByRole($preview, 'button', { name: '1번째 관련 경험 삭제' }),
        {
          delay: 100,
        },
      );

      expect(queryByRole($preview, 'button', { name: '관련 경험 추가' })).toBeInTheDocument();
      expect(queryByRole($preview, '관련 경험 2')).not.toBeInTheDocument();
      expect(queryByRole($preview, '관련 경험 3')).not.toBeInTheDocument();
    });
  });

  describe('직무 관련 경험 입력하기', () => {
    test('좌측 미리보기에서 편집할 직무 관련 경험을 클릭하면 우측 입력기에 이에 해당하는 내용이 나타나게 해주세요.', async () => {
      render(<App />);
      const $preview = await screen.findByLabelText('preview');

      await userEvent.click(await findByRole($preview, 'button', { name: '관련 경험 추가' }), {
        delay: 100,
      });

      await userEvent.click(await screen.findByText('관련 경험 2'));

      expect(await screen.findByLabelText('제목')).toBeInTheDocument();
      expect(await screen.findByLabelText('기간')).toBeInTheDocument();

      await userEvent.type(await screen.findByLabelText('제목'), '프론트엔드 멘토링 프로그램');
      await userEvent.type(await screen.findByLabelText('기간'), '2024.01.01 ~ 2024.02.01');

      expect(await screen.findByLabelText('관련 경험 2')).toBeInTheDocument();
      const $exp1 = await screen.findByLabelText('관련 경험 1');
      const $exp2 = await screen.findByLabelText('관련 경험 2');
      expect(queryByText($exp1, '프론트엔드 멘토링 프로그램')).not.toBeInTheDocument();
      expect(queryByText($exp1, '2024.01.01 ~ 2024.02.01')).not.toBeInTheDocument();
      expect(await findByText($exp2, '프론트엔드 멘토링 프로그램')).toBeInTheDocument();
      expect(await findByText($exp2, '2024.01.01 ~ 2024.02.01')).toBeInTheDocument();
    });
  });
});

describe('요구사항5: 지원서 제출하기', () => {
  test('제출하기 버튼을 클릭하면 입력된 내용을 갈무리하고 지원서 API를 이용해 제출해주세요.', async () => {
    render(<App />);

    await userEvent.type(await screen.findByLabelText('간단한 자기소개'), '안녕하세요', {
      delay: 200,
    });
    const $list = await screen.findByLabelText('job catalog list');

    expect($list).toBeInTheDocument();

    await userEvent.click(await findByRole($list, 'button', { name: 'Frontend Developer' }));

    await userEvent.click(await screen.findByText('관련 경험 1'));

    expect(await screen.findByLabelText('제목')).toBeInTheDocument();
    expect(await screen.findByLabelText('기간')).toBeInTheDocument();

    await userEvent.type(await screen.findByLabelText('제목'), '프론트엔드 멘토링 프로그램');
    await userEvent.type(await screen.findByLabelText('기간'), '2024.01.01 ~ 2024.02.01');

    await userEvent.click(await screen.findByRole('button', { name: '제출하기' }), { delay: 400 });

    expect(await screen.findByText('지원서를 제출할까요?')).toBeInTheDocument();
    await userEvent.click(await screen.findByRole('button', { name: '확인' }));

    expect(postSpy).toHaveBeenCalled();
    const calls = postSpy.mock.calls;

    expect(calls[0]?.[0]).toEqual('/api/jobs/apply');
    expect(calls[0]?.[1]).toEqual({
      jobCatalogId: 'JOB001',
      shortIntroduction: '안녕하세요',
      relatedExperiences: [
        { title: '프론트엔드 멘토링 프로그램', period: '2024.01.01 ~ 2024.02.01' },
      ],
    });
  });
});
