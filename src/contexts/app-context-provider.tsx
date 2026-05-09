import { useCallback, useState } from 'react';
import { AppContext } from './app-context';
import {
  parse,
  type GeoJSONPolygon,
  stringify,
  type GeoJSONPosition,
} from 'wellknown';

type AppContextProviderProps = {
  children: React.ReactNode;
};

const AppContextProvider: React.FC<AppContextProviderProps> = ({ children }) => {
  const [wktString, setWktString] = useState<string>();
  const [errorWktString, setErrorWktString] = useState<string>();
  const [points, setPoints] = useState<[number, number][]>();

  const handleSubmit = useCallback((wkt: string) => {
    const wktParsed = parse(wkt);
    if (wktParsed === null) {
      setErrorWktString('Invalid Well-known Text String');
      setPoints(undefined);
      return;
    }
    setWktString(wkt);
    setErrorWktString(undefined);
    setPoints(
      (wktParsed as GeoJSONPolygon).coordinates[0]
        .slice(0, -1)
        .map((e) => [e[0] * 10, e[1] * 10]) as []
    );
  }, []);

  const handleReset = useCallback(() => {
    setWktString(undefined);
    setErrorWktString(undefined);
    setPoints(undefined);
  }, []);

  const handleDragMove = useCallback(
    (index: number, newPos: [number, number]) => {
      if (!points) return;
      const updatedPoints = [...points];
      updatedPoints[index] = newPos;
      setPoints(updatedPoints);

      const coordinates = updatedPoints.map((e) => [
        e[0] / 10,
        e[1] / 10,
      ]) as GeoJSONPosition[];

      const geoJSON: GeoJSONPolygon = {
        type: 'Polygon',
        coordinates: [[...coordinates, coordinates[0]]],
      };

      setWktString(stringify(geoJSON));
    },
    [points]
  );

  return (
    <AppContext.Provider
      value={{
        wktString,
        setWktString,
        errorWktString,
        setErrorWktString,
        handleSubmit,
        handleReset,
        points,
        handleDragMove,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
