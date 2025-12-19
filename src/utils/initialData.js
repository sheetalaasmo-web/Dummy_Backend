// backend/src/utils/initialData.js
const seedDigits = Array.from({ length: 10 }, (_, i) => ({
  label: i.toString(),
  entries: [],
  total: 0,
}));

const generateThreeDigitCards = () => {
    const cards = [];
    for (let i = 0; i < 220; i++) {
        const label = i.toString().padStart(3, '0'); // Simple generation
        cards.push({
            label,
            currentPrice: null,
            priceHistory: [],
            isFavorite: false,
        });
    }
    return cards;
};

const seedFamilies = [
  {
    name: 'Royal Berry Family',
    members: Array.from({ length: 8 }, (_, i) => ({ name: `Member ${i + 1}`, balance: 0 })),
    broadcastHistory: [],
    totalBalance: 0,
  },
];

module.exports = { seedDigits, generateThreeDigitCards, seedFamilies };