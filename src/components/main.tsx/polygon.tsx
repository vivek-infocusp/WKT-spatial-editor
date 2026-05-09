import { useContext } from 'react';
import { Group, Layer, Line, Stage } from 'react-konva';
import { AppContext } from '../../contexts/app-context';
import Vertex from './vertex';
import EdgeOverlay from './edge-overlay';

const Polygon: React.FC = () => {
  const { points, handleDragMove } = useContext(AppContext);

  if (!points) {
    return null;
  }

  return (
    <div className="relative top-0 left-0">
      <Stage width={window.innerWidth - 360} height={window.innerHeight - 41}>
        <Layer>
          <Group>
            <Line
              points={points.flat()}
              fill="#d4d4d4"
              stroke="#e5e5e5"
              strokeWidth={1}
              closed
            />
            {points.map((p, i) => (
              <Vertex point={p} index={i} onDragMove={handleDragMove} />
            ))}
          </Group>
        </Layer>
      </Stage>
      <EdgeOverlay />
    </div>
  );
};

export default Polygon;
