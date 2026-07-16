import React from 'react';
import styled from 'styled-components';

const StyledGraphic = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 700 / 438;
  border-radius: var(--border-radius);
  overflow: hidden;
  background: linear-gradient(150deg, #0e2447 0%, #0a192f 55%, #060f22 100%);
  box-shadow: inset 0 0 0 1px var(--lightest-navy);

  @media (max-width: 768px) {
    height: 100%;
  }

  /* faint blueprint grid */
  &:before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: linear-gradient(var(--lightest-navy) 1px, transparent 1px),
      linear-gradient(90deg, var(--lightest-navy) 1px, transparent 1px);
    background-size: 26px 26px;
    opacity: 0.1;
    pointer-events: none;
  }

  svg {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
  }

  text {
    font-family: var(--font-mono);
    fill: var(--slate);
  }

  .chip {
    fill: var(--green-tint);
    stroke: var(--green);
    stroke-width: 1;
  }
  .chip-text {
    fill: var(--green);
    font-size: 13px;
    letter-spacing: 1px;
  }
  .node {
    fill: var(--light-navy);
    stroke: var(--lightest-navy);
    stroke-width: 1.5;
  }
  .node-label {
    fill: var(--light-slate);
    font-size: 14px;
    text-anchor: middle;
  }
  .edge {
    stroke: var(--lightest-navy);
    stroke-width: 1.5;
    fill: none;
  }
  .accent {
    fill: var(--green);
  }
  .accent-stroke {
    stroke: var(--green);
    fill: none;
  }

  /* --- leader / active node glow --- */
  .leader {
    fill: var(--green-tint);
    stroke: var(--green);
    stroke-width: 2;
  }

  @media (prefers-reduced-motion: no-preference) {
    .flow {
      stroke-dasharray: 5 9;
      animation: dash 1.1s linear infinite;
    }
    .breathe {
      transform-box: fill-box;
      transform-origin: center;
      animation: breathe 2.6s ease-in-out infinite;
    }
    .scan {
      animation: scan 3.4s ease-in-out infinite;
    }
  }

  @keyframes dash {
    to {
      stroke-dashoffset: -28;
    }
  }
  @keyframes breathe {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.55;
    }
  }
  @keyframes scan {
    0%,
    100% {
      transform: translateX(0);
      opacity: 0.15;
    }
    50% {
      transform: translateX(560px);
      opacity: 0.4;
    }
  }
`;

/* ---------- RaftKV: consensus cluster ---------- */
const RaftKV = () => {
  const leader = { x: 350, y: 110 };
  const followers = [
    { x: 150, y: 230 },
    { x: 550, y: 230 },
    { x: 240, y: 350 },
    { x: 460, y: 350 },
  ];
  const log = (cx: number, cy: number, committed: number) =>
    Array.from({ length: 4 }).map((_, i) => (
      <rect
        key={i}
        x={cx - 26 + i * 14}
        y={cy + 34}
        width="10"
        height="10"
        rx="1.5"
        fill={i < committed ? 'var(--green)' : 'var(--lightest-navy)'}
        opacity={i < committed ? 0.9 : 1}
      />
    ));

  return (
    <svg viewBox="0 0 700 438" role="img" aria-label="Raft consensus cluster diagram">
      <rect className="chip" x="28" y="26" width="150" height="30" rx="15" />
      <text className="chip-text" x="47" y="46">
        RAFT · term 3
      </text>

      {followers.map((f, i) => (
        <line key={i} className="edge flow" x1={leader.x} y1={leader.y} x2={f.x} y2={f.y} />
      ))}

      {followers.map((f, i) => (
        <g key={i}>
          <circle className="node" cx={f.x} cy={f.y} r="26" />
          <text className="node-label" x={f.x} y={f.y + 5}>
            F{i + 1}
          </text>
          {log(f.x, f.y, 3)}
        </g>
      ))}

      <circle className="leader breathe" cx={leader.x} cy={leader.y} r="38" />
      <circle className="node" cx={leader.x} cy={leader.y} r="30" style={{ fill: 'var(--light-navy)' }} />
      <text
        className="node-label"
        x={leader.x}
        y={leader.y + 6}
        style={{ fill: 'var(--green)', fontSize: 18, fontWeight: 700 }}>
        L
      </text>
      {log(leader.x, leader.y, 4)}

      <text x="500" y="410" style={{ fill: 'var(--slate)', fontSize: 13 }}>
        linearizable · quorum 3/5
      </text>
    </svg>
  );
};

/* ---------- CodeCartographer: knowledge graph ---------- */
const CodeCartographer = () => {
  const nodes = [
    { x: 120, y: 120, r: 20 },
    { x: 250, y: 210, r: 26 },
    { x: 180, y: 320, r: 18 },
    { x: 360, y: 120, r: 16 },
    { x: 430, y: 250, r: 30 },
    { x: 560, y: 160, r: 20 },
    { x: 600, y: 320, r: 18 },
    { x: 340, y: 350, r: 16 },
  ];
  const edges = [
    [0, 1],
    [1, 2],
    [1, 3],
    [1, 4],
    [3, 4],
    [4, 5],
    [4, 6],
    [4, 7],
    [2, 7],
  ];
  // highlighted citation path: query -> 1 -> 4 -> 5
  const path = [1, 4, 5];

  return (
    <svg viewBox="0 0 700 438" role="img" aria-label="Codebase knowledge graph">
      <rect className="chip" x="28" y="26" width="176" height="30" rx="15" />
      <text className="chip-text" x="47" y="46">
        ask the codebase
      </text>

      {edges.map(([a, b], i) => (
        <line
          key={i}
          className="edge"
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
        />
      ))}

      {/* cited path */}
      {path.slice(0, -1).map((a, i) => (
        <line
          key={i}
          className="accent-stroke flow"
          strokeWidth={2.5}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[path[i + 1]].x}
          y2={nodes[path[i + 1]].y}
        />
      ))}

      {nodes.map((n, i) => {
        const onPath = path.includes(i);
        return (
          <circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={n.r}
            className={onPath ? 'leader' : 'node'}
          />
        );
      })}

      {/* cited source tag */}
      <g transform="translate(468, 236)">
        <rect x="0" y="0" width="150" height="28" rx="4" fill="var(--dark-navy)" stroke="var(--green)" strokeWidth="1" />
        <text x="12" y="19" style={{ fill: 'var(--green)', fontSize: 13 }}>
          retriever.py:142
        </text>
      </g>

      <text x="88" y="392" style={{ fill: 'var(--slate)', fontSize: 13 }}>
        dense + BM25 + rerank
      </text>
    </svg>
  );
};

/* ---------- Lattice: order book / matching engine ---------- */
const Lattice = () => {
  const asks = [
    { p: '101.05', d: 0.42 },
    { p: '101.04', d: 0.58 },
    { p: '101.03', d: 0.35 },
    { p: '101.02', d: 0.72 },
  ];
  const bids = [
    { p: '101.01', d: 0.8 },
    { p: '101.00', d: 0.5 },
    { p: '100.99', d: 0.66 },
    { p: '100.98', d: 0.3 },
  ];
  const rowH = 26;
  const top = 92;
  const mid = 350;
  const maxW = 190;

  return (
    <svg viewBox="0 0 700 438" role="img" aria-label="Limit order book matching engine">
      <rect className="chip" x="28" y="26" width="184" height="30" rx="15" />
      <text className="chip-text" x="47" y="46">
        matching engine
      </text>

      {/* asks (right, pink) */}
      {asks.map((a, i) => {
        const y = top + i * rowH;
        const w = a.d * maxW;
        return (
          <g key={`a${i}`}>
            <rect x={mid} y={y} width={w} height={rowH - 6} rx="2" fill="var(--pink)" opacity="0.22" />
            <rect x={mid} y={y} width="3" height={rowH - 6} fill="var(--pink)" />
            <text x={mid + 10} y={y + 15} style={{ fill: 'var(--pink)', fontSize: 14 }}>
              {a.p}
            </text>
          </g>
        );
      })}

      {/* spread */}
      <line x1="60" y1={top + asks.length * rowH + 6} x2="640" y2={top + asks.length * rowH + 6} className="accent-stroke" strokeDasharray="4 6" opacity="0.6" />
      <rect className="accent" x={mid - 34} y={top + asks.length * rowH - 6} width="68" height="22" rx="11" opacity="0.15" />
      <text x={mid} y={top + asks.length * rowH + 9} style={{ fill: 'var(--green)', fontSize: 12, textAnchor: 'middle' }}>
        spread
      </text>

      {/* bids (left, green) */}
      {bids.map((b, i) => {
        const y = top + (asks.length + 1) * rowH + i * rowH;
        const w = b.d * maxW;
        return (
          <g key={`b${i}`}>
            <rect x={mid - w} y={y} width={w} height={rowH - 6} rx="2" fill="var(--green)" opacity="0.18" />
            <rect x={mid - 3} y={y} width="3" height={rowH - 6} fill="var(--green)" />
            <text x={mid - 10} y={y + 15} style={{ fill: 'var(--green)', fontSize: 14, textAnchor: 'end' }}>
              {b.p}
            </text>
          </g>
        );
      })}

      {/* latency histogram (HdrHistogram nod) */}
      <text x="60" y="410" style={{ fill: 'var(--slate)', fontSize: 12 }}>
        p99
      </text>
      {[10, 16, 24, 20, 14, 9, 6, 4, 3, 2].map((h, i) => (
        <rect
          key={i}
          x={100 + i * 12}
          y={410 - h}
          width="8"
          height={h}
          rx="1"
          fill="var(--green)"
          opacity="0.5"
        />
      ))}
      <text x="240" y="410" style={{ fill: 'var(--green)', fontSize: 12 }}>
        1.4µs · zero-alloc
      </text>
    </svg>
  );
};

const graphics: Record<string, React.FC> = {
  raftkv: RaftKV,
  codecartographer: CodeCartographer,
  lattice: Lattice,
};

interface FeaturedGraphicProps {
  variant: string;
}

const FeaturedGraphic: React.FC<FeaturedGraphicProps> = ({ variant }) => {
  const Graphic = graphics[variant];
  if (!Graphic) {
    return null;
  }
  return (
    <StyledGraphic>
      <Graphic />
    </StyledGraphic>
  );
};

export default FeaturedGraphic;
