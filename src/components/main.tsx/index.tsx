import AppContextProvider from '../../contexts/app-context-provider';
import RenderContainer from './render-container';
import WktEditor from './wkt-editor';

const MainContainer: React.FC = () => {
  return (
    <AppContextProvider>
      <main className="flex-grow flex">
        <WktEditor />
        <RenderContainer />
      </main>
    </AppContextProvider>
  );
};

export default MainContainer;
