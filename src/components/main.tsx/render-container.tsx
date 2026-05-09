import Grid from './grid';
import Polygon from './polygon';

const RenderContainer: React.FC = () => {
  return (
    <div className="grow relative">
      <Grid />
      <Polygon />
    </div>
  );
};

export default RenderContainer;
