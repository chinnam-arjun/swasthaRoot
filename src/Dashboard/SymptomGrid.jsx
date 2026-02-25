import SymptomCard from "./SymptomCard";

const SymptomGrid = ({ symptoms }) => {
  return (
    <div className="grid md:grid-cols-3 gap-6 mb-12">
      {symptoms.map((item) => (
        <SymptomCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default SymptomGrid;