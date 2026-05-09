import React, { createContext } from 'react';

type AppContext = {
  wktString?: string;
  setWktString: React.Dispatch<React.SetStateAction<string | undefined>>;
  errorWktString?: string;
  setErrorWktString: React.Dispatch<React.SetStateAction<string | undefined>>;
  points?: [number, number][];
  handleSubmit: (wkt: string) => void;
  handleReset: () => void;
  handleDragMove: (index: number, newPos: [number, number]) => void;
};

export const AppContext = createContext<AppContext>({
  setWktString: () => {
    throw new Error('Not Implementent');
  },
  setErrorWktString: () => {
    throw new Error('Not Implementent');
  },
  handleSubmit: () => {
    throw new Error('Not Implementent');
  },
  handleReset: () => {
    throw new Error('Not Implementent');
  },
  handleDragMove: () => {
    throw new Error('Not Implementent');
  },
});
