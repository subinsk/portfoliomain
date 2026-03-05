import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { IconLoader } from '@components/icons';

interface LoaderProps {
  finishLoading: () => void;
}

const StyledLoader = styled.div<{ $isMounted: boolean }>`
  ${({ theme }) => theme.mixins.flexCenter};
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 100%;
  background-color: var(--dark-navy);
  z-index: 99;

  .logo-wrapper {
    width: max-content;
    max-width: 100px;
    transition: var(--transition);
    opacity: ${(props: any) => (props.$isMounted ? 1 : 0)};

    svg {
      display: block;
      width: 100%;
      height: 100%;
      margin: 0 auto;
      fill: none;
      user-select: none;

      #B {
        opacity: 0;
      }
    }
  }
`;

const Loader: React.FC<LoaderProps> = ({ finishLoading }) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsMounted(true), 10);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (isMounted) {
      document.body.classList.add('hidden');
    }
  }, [isMounted]);

  useEffect(() => {
    const animate = async () => {
      try {
        const anime = (await import('animejs')).default;
        const loader = anime.timeline({
          complete: () => {
            document.body.classList.remove('hidden');
            finishLoading();
          },
        });

        loader
          .add({
            targets: '#logo path',
            delay: 300,
            duration: 1500,
            easing: 'easeInOutQuart',
            strokeDashoffset: [anime.setDashoffset, 0],
          })
          .add({
            targets: '#logo #B',
            duration: 700,
            easing: 'easeInOutQuart',
            opacity: 1,
          })
          .add({
            targets: '#logo',
            delay: 500,
            duration: 300,
            easing: 'easeInOutQuart',
            opacity: 0,
            scale: 0.1,
          })
          .add({
            targets: '.loader',
            duration: 200,
            easing: 'easeInOutQuart',
            opacity: 0,
            zIndex: -1,
          });
      } catch (e) {
        // If animejs fails, just finish loading
        document.body.classList.remove('hidden');
        finishLoading();
      }
    };

    animate();
  }, []);

  return (
    <StyledLoader className="loader" $isMounted={isMounted}>
      <div className="logo-wrapper">
        <IconLoader />
      </div>
    </StyledLoader>
  );
};

export default Loader;
