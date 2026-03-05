const isSSR = typeof window === 'undefined';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const sr = isSSR ? null : require('scrollreveal').default();

export default sr;
