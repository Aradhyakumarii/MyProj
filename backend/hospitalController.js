const hospitals = [
  { name: 'AIIMS', city: 'Delhi', contact: '011123456' },
  { name: 'Apollo Hospital', city: 'Delhi', contact: '011987654' },
  { name: 'Fortis Hospital', city: 'Mumbai', contact: '0221234567' },
  { name: 'Lilavati Hospital', city: 'Mumbai', contact: '0229876543' },
  { name: 'Manipal Hospital', city: 'Bangalore', contact: '0801234567' },
  { name: 'Narayana Health', city: 'Bangalore', contact: '0809876543' },
  { name: 'Medanta Hospital', city: 'Gurgaon', contact: '0124123456' },
  { name: 'Max Super Speciality', city: 'Delhi', contact: '0115551234' },
  { name: 'Kokilaben Hospital', city: 'Mumbai', contact: '0225559876' },
  { name: 'Columbia Asia', city: 'Bangalore', contact: '0805554321' },
];

const searchHospitals = (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({
        success: false,
        message: 'city query parameter is required',
      });
    }

    const results = hospitals.filter(
      (h) => h.city.toLowerCase() === city.toLowerCase()
    );

    return res.status(200).json(results);
  } catch (error) {
    console.error('Hospital search error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error during hospital search',
    });
  }
};

module.exports = { searchHospitals };
