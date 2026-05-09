import React, { useContext, useState } from 'react';
import { AppContext } from '../../contexts/app-context';
import { edgeDist, edgeMidpoint, getDegree, getLabelPosition } from './helper';
import { Checkbox } from '../ui/checkbox';
import { cn } from '../../lib/utils';

export const EdgeOverlay: React.FC = () => {
  const { points } = useContext(AppContext);
  const [selectedEdges, setSelectedEdges] = useState<number[]>([]);

  if (!points) {
    return null;
  }

  const edges = points.map((p, i) => {
    const next = points[(i + 1) % points.length];
    return {
      points: [p, next],
      mid: edgeMidpoint(p, next),
      length: edgeDist(p, next),
    };
  });

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {edges.map(({ points, mid, length }, index) => {
        const checked = selectedEdges.includes(index);
        const angle = getDegree(points[0], points[1], points);
        const labelPostion = getLabelPosition(points[0], points[1], points);

        return (
          <React.Fragment key={index}>
            <Checkbox
              checked={checked}
              onClick={() =>
                setSelectedEdges((prev) =>
                  prev.includes(index)
                    ? prev.filter((e) => e !== index)
                    : [...prev, index]
                )
              }
              className={cn(`data-unchecked:bg-background`)}
              style={{
                position: 'absolute',
                left: mid[0],
                top: mid[1],
                transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                pointerEvents: 'auto',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: labelPostion.left,
                top: labelPostion.top,
                transform: `translate(-50%, -50%) rotate(${angle}deg)`,
              }}
            >
              <p>{length}</p>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default EdgeOverlay;
