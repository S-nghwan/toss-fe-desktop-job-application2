import { value } from '__toss__/libs';
import { css } from '@emotion/react';
import { Stack } from '@toss/emotion-utils';
import { motion } from 'framer-motion';
import { ComponentProps, ReactNode } from 'react';

export namespace ui {
  export function Button({
    size = 'medium',
    variant = 'default',
    ...rest
  }: ComponentProps<'button'> & {
    size?: 'small' | 'medium' | 'large';
    variant?: 'default' | 'primary';
  }) {
    return (
      <button
        {...rest}
        css={css`
          ${value(() => {
            switch (size) {
              case 'small':
                return `
                      font-size: 0.8em;
                      padding: 3px 8px;
    
                    `;
              case 'medium':
                return 'padding: 8px 16px;';
              case 'large':
                return 'padding: 12px 24px;';
            }
          })}
          ${value(() => {
            switch (variant) {
              case 'default':
                return `
                            color: var(--grey700);
                            background-color: var(-grey100);
                            transition: background .2s ease,color .1s ease;
                            &:hover {
                              background-color: var(--grey300);
                            }
                          `;
              case 'primary':
                return `
                            color: var(--grey50);
                            background-color: var(--blue500);
                            transition: background .2s ease,color .1s ease;
                            &:hover {
                              background-color: var(--blue700);
                            }
                          `;
            }
          })}
        `}
      />
    );
  }

  export function TextButton(props: Omit<ComponentProps<typeof Button>, 'variant'>) {
    return (
      <Button
        {...props}
        css={css`
          font-weight: unset;
          padding: 6px 16px;
          background-color: transparent;
        `}
      />
    );
  }

  export function ConfirmDialog({
    title,
    description,
    onOK,
    onCancel,
  }: {
    title: ReactNode;
    description?: ReactNode;
    onOK: () => void;
    onCancel: () => void;
  }) {
    return (
      <>
        <motion.div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.5)',
            margin: 0,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />
        <motion.div
          style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '20px',
            background: '#fff',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.07)',
            minWidth: '300px',
            borderRadius: '16px',
          }}
        >
          <Stack gutter={10}>
            <h3>{title}</h3>

            <p>{description}</p>
            <Stack.Horizontal
              gutter={10}
              align="center"
              css={css`
                align-self: flex-end;
              `}
            >
              <ui.Button variant="primary" onClick={onOK}>
                확인
              </ui.Button>
              <ui.Button onClick={onCancel}>취소</ui.Button>
            </Stack.Horizontal>
          </Stack>
        </motion.div>
      </>
    );
  }
}
