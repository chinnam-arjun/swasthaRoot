import { Link } from "react-router-dom";

const SymptomCard = ({ item }) => {
  return (
    <Link to={`/dashboard/${item.id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden">
        <img
          src={item.image}
          alt={item.id}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h3 className="text-xl font-semibold capitalize text-green-600">
            {item.id}
          </h3>
          <p className="text-gray-500 text-sm mt-2">
            Click to explore treatments and Ayurvedic remedies.
          </p>
        </div>
      </div>
    </Link>
  );
};

export default SymptomCard;