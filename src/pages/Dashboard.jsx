import { useState } from "react";
import data from "../data/data.json";
import WelcomeBanner from "../Dashboard/welcomeBanner";
import SearchBar from "../Dashboard/SearchBar";
import SymptomGrid from "../Dashboard/SymptomGrid";
import EducationalCards from "../Dashboard/EducationalCards";

const Dashboard = () => {
  const [search, setSearch] = useState("");

  const symptoms = Object.values(data);
  console.log(symptoms[0].symptoms[0]);

  const filtered = symptoms.filter((item) =>
    item.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <WelcomeBanner />
        <SearchBar search={search} setSearch={setSearch} />
        <SymptomGrid symptoms={filtered} />
        <EducationalCards />
      </div>
    </div>
  );
};

export default Dashboard;