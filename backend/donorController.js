const donorModel = require('./donorModel');

const registerDonor = async (req, res) => {
  try {
    const { name, email, contact, bloodGroup, city } = req.body;

    await donorModel.createDonor(name, email, contact, bloodGroup, city);

    return res.status(201).json({
      success: true,
      message: 'Donor registered successfully',
    });
  } catch (error) {
    console.error('Donor registration error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error during donor registration',
    });
  }
};

const searchDonors = async (req, res) => {
  try {
    const { bloodGroup } = req.query;

    if (!bloodGroup) {
      return res.status(400).json({
        success: false,
        message: 'bloodGroup query parameter is required',
      });
    }

    const donors = await donorModel.findByBloodGroup(bloodGroup);

    return res.status(200).json(donors);
  } catch (error) {
    console.error('Donor search error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Server error during donor search',
    });
  }
};

module.exports = { registerDonor, searchDonors };
