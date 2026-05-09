import { memo } from 'react';

const Grid: React.FC = () => {
  return (
    <div
      className="absolute top-0 left-0 flex flex-wrap overflow-hidden"
      style={{ height: 'calc(100dvh - 41px)' }}
    >
      {Array(20000)
        .fill(undefined)
        .map((_, index) => (
          <div
            key={index}
            className="w-[10px] h-[10px] box-border border-b-1 border-r-1 border-border"
          />
        ))}
    </div>
  );
};

export default memo(Grid);
