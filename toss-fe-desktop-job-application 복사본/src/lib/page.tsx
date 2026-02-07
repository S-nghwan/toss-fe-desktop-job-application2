import { css } from '@emotion/react';
import { Flex, padding, Stack } from '@toss/emotion-utils';
import { ReactNode } from 'react';

export function PageLayout({
  header,
  body,
  aside,
}: {
  header: ReactNode;
  body: ReactNode;
  aside: ReactNode;
}) {
  return (
    <Flex
      direction="column"
      css={css`
        width: 100vw;
        height: 100vh;
      `}
    >
      {header}
      <Flex
        align="stretch"
        css={css`
          flex: 1 auto;
          overflow-y: hidden;
        `}
      >
        <Flex
          direction="column"
          align="center"
          css={css`
            background-color: var(--grey100);
            padding: 40px;
            overflow-y: auto;
            flex: 2;
          `}
        >
          <Flex
            direction="column"
            align="stretch"
            css={css`
              min-width: 600px;
              max-width: 700px;
            `}
          >
            {body}
          </Flex>
        </Flex>
        <Stack
          gutter={20}
          css={css`
            padding-left: 20px;
            padding-right: 20px;
            flex: 1;
            max-width: 600px;
            overflow-y: auto;
          `}
          align="stretch"
        >
          {aside}
        </Stack>
      </Flex>
    </Flex>
  );
}
export function Header({
  left,
  title,
  right,
}: {
  left?: ReactNode;
  title: ReactNode;
  right?: ReactNode;
}) {
  return (
    <Flex align="center" css={padding(20)}>
      {left}
      {title}
      <div>{right}</div>
    </Flex>
  );
}
