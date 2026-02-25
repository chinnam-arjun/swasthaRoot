const EducationalCards = () => {
  const cards = [
    {
      title: "Ayurveda Principles",
      text: "Ayurveda focuses on balancing Vata, Pitta, and Kapha for natural healing."
    },
    {
      title: "Dinacharya Tips",
      text: "Wake up early, oil pulling, yoga, and mindful eating are daily Ayurvedic habits."
    },
    {
      title: "General Awareness",
      text: "Avoid overusing modern medicines for mild conditions. Prevention is key."
    }
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <div key={index} className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-semibold text-green-600 mb-3">
            {card.title}
          </h3>
          <p className="text-gray-600 text-sm">
            {card.text}
          </p>
        </div>
      ))}
    </div>
  );
};

export default EducationalCards;