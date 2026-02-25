import { useParams } from "react-router-dom";
import data from "../data/data.json";

const SymptomDetail = () => {
  const { id } = useParams();
  const symptom = data[id];
  console.log(symptom);

  if (!symptom) return <div>Not Found</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 py-10">

        <h1 className="text-4xl font-bold text-green-600 capitalize mb-6">
          {id}
        </h1>

        <img
          src={`/${symptom.image}`}
          alt={id}
          className="w-full h-64 object-cover rounded-xl mb-8"
        />
        {
          console.log(symptom.image)
        }

        <Section title="Symptoms" list={symptom.symptoms} />
        <Section title="Modern Medicines" list={symptom["current_medicines"]} />
        <Section title="Risks of Overuse" list={symptom["issues_by_overusing"]} />
        <Section title="Ayurvedic Remedies" list={symptom["ayurvedic_remedies"]} />
        <Section title="Fruits & Diet" list={symptom["fruits_and_diet"]} />
        <Section title="Lifestyle Changes" list={symptom["lifestyle_changes"]} />
        <Section title="When to See Doctor" list={symptom["when_to_see_a_doctor"]} />

      </div>
    </div>
  );
};

const Section = ({ title, list }) => (
  <div className="mb-8 bg-white p-6 rounded-xl shadow">
    <h2 className="text-2xl font-semibold text-green-600 mb-4">
      {title}
    </h2>
    <ul className="list-disc pl-6 space-y-2 text-gray-700">
      {list.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
    </div>
);

export default SymptomDetail;