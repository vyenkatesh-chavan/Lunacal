import TabsWidget from "./components/TabsWidget"
import GalleryWidget  from "./components/GalleryWidget";
const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1C1C1C] to-[#2E2E2E] flex items-center justify-center p-8">
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Half - Empty for now */}
        <div className="hidden lg:block"></div>

        {/* Right Half - Widgets */}
        <div className="flex flex-col gap-6">
          <TabsWidget/>
          <GalleryWidget />
        </div>
      </div>
    </div>
  );
};

export default App;