import Card from "../../components/Card";
const CardSummary = () => {
  return (
    <>
      {/* card */}
      <div className="flex flex-row flex-wrap   justify-between items-center ">
        <div className="flex  ">
          <Card
            title={"Product QTY"}
            value={"3000"}
            percentage={40}
            isUp={true}
          />
        </div>
        <div className="flex ">
          <Card
            title={"delay delivery"}
            value={"48"}
            percentage={3}
            isUp={false}
          />
        </div>
        <div className="flex ">
          <Card
            title={"On-time delivery"}
            value={"2000"}
            percentage={70}
            isUp={true}
          />
        </div>
        <div className="flex ">
          <Card title={"Order"} value={"2048"} percentage={79} isUp={true} />
        </div>
      </div>
    </>
  );
};

export default CardSummary;
