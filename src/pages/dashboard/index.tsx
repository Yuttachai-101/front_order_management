import CardSummary from "./CardSummary";

const DashboardPage = () => {
  return (
    <>
      <CardSummary />
      <div className="max-h-[calc(100vh-250px)] overflow-y-auto ">
        <div className="h-[700px] mt-10 bg-white/50 rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center">
          <p className="text-gray-400">Long Content Area</p>
        </div>

        <div className="h-[700px] mt-10 bg-white/50 rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center">
          <p className="text-gray-400">Long Content Area</p>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
