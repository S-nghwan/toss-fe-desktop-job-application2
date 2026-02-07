import { css } from '@emotion/react';
import { Flex } from '@toss/emotion-utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Fragment, ReactElement, ReactNode, useEffect, useState } from 'react';
import { v4 } from 'uuid';

export interface QueuedToast {
  id: string;
  render: (params: { index: number }) => ReactElement;
  options: { duration: number };
  order: number;
}

let queueToastFn: (params: Omit<QueuedToast, 'order'>) => void = () => {};

export namespace toast {
  let order = 0;
  export function Placeholder() {
    const [toastById, setToastById] = useState<Record<string, QueuedToast | null>>({});
    useEffect(() => {
      queueToastFn = ({
        id,
        render,
        options,
      }: {
        id: string;
        render: (params: { index: number }) => ReactElement;
        options: { duration: number };
      }) => {
        setToastById((prev) => ({ ...prev, [id]: { id, render, options, order } }));
        order++;
        setTimeout(() => {
          setToastById((prev) => ({ ...prev, [id]: null }));
        }, options.duration);
      };
      return () => {
        queueToastFn = () => {};
      };
    }, [toastById]);
    return (
      <div
        css={css`
          position: fixed;
          top: 0;
          width: 100%;
          pointer-events: none;
        `}
      >
        <AnimatePresence>
          {Object.values(toastById)
            .filter((t): t is QueuedToast => t != null)
            .sort((lhs, rhs) => lhs.order - rhs.order)
            .map((t, idx) => (
              <Fragment key={t.id}>{t.render({ index: idx })}</Fragment>
            ))}
        </AnimatePresence>
      </div>
    );
  }
  export function success(message: string, options: { duration: number } = { duration: 3000 }) {
    return queueToastFn({
      id: v4(),
      render: ({ index }) => (
        <Toast
          index={index}
          message={message}
          left={
            <img
              alt=""
              src="https://static.toss.im/icons/png/4x/icon-check-circle-green.png"
              css={css`
                width: 16px;
                height: 16px;
              `}
            />
          }
        />
      ),
      options,
    });
  }
  export function error(message: string, options: { duration: number } = { duration: 3000 }) {
    return queueToastFn({
      id: v4(),
      render: ({ index }) => (
        <Toast
          index={index}
          message={message}
          left={
            <img
              alt=""
              src="https://static.toss.im/icons/png/4x/icon-x-circle-red.png"
              css={css`
                width: 16px;
                height: 16px;
              `}
            />
          }
        />
      ),
      options,
    });
  }
}

function Toast({ index, message, left }: { index: number; message: string; left: ReactNode }) {
  const [top] = useState(25 + 40 * index);
  return (
    <motion.div
      style={{
        minWidth: 150,
        position: 'fixed',
        top,
        backgroundColor: '#fff',
        borderRadius: '16px',
        padding: '6px 12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.07)',
      }}
      initial={{
        opacity: 0,
        left: '50%',
        x: '-50%',
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: -20,
      }}
      transition={{ type: 'spring' }}
    >
      <Flex align="center">
        {left}
        <span
          css={css`
            margin-left: 8px;
            line-height: 1;
          `}
        >
          {message}
        </span>
      </Flex>
    </motion.div>
  );
}
