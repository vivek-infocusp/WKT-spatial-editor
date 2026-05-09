import { useState } from 'react';
import { Circle } from 'react-konva';

type VertexProps = {
  point: [number, number];
  index: number;
  onDragMove: (index: number, newPos: [number, number]) => void;
};

const Vertex: React.FC<VertexProps> = ({ point, index, onDragMove }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Circle
      x={point[0]}
      y={point[1]}
      radius={7}
      fill={hovered ? '#171717' : '#737373'}
      stroke="#d4d4d4"
      strokeWidth={2}
      draggable
      hitStrokeWidth={8}
      onMouseEnter={(e) => {
        setHovered(true);
        const stage = e.target.getStage();
        if (stage !== null) {
          stage.container().style.cursor = 'pointer';
        }
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        const stage = e.target.getStage();
        if (stage !== null) {
          stage.container().style.cursor = 'default';
        }
      }}
      onDragMove={(e) => {
        onDragMove(index, [e.target.x(), e.target.y()]);
      }}
    />
  );
};

export default Vertex;
