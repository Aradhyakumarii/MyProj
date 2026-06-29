const validateSignup = (req, res, next) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username, email, and password are required',
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email format',
    });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required',
    });
  }

  next();
};

const validateDonor = (req, res, next) => {
  const { name, email, contact, bloodGroup, city } = req.body;
  const validBloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  if (!name || !email || !contact || !bloodGroup || !city) {
    return res.status(400).json({
      success: false,
      message: 'All donor fields are required',
    });
  }

  if (!validBloodGroups.includes(bloodGroup)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid blood group. Use A+, A-, B+, B-, AB+, AB-, O+, or O-',
    });
  }

  if (!/^\d{10}$/.test(contact)) {
    return res.status(400).json({
      success: false,
      message: 'Contact must be a 10-digit number',
    });
  }

  next();
};

module.exports = { validateSignup, validateLogin, validateDonor };
