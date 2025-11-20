const { Vendor, User, Package } = require('../models');
const { Op } = require('sequelize');

exports.getVendors = async (req, res) => {
  try {
    const { category, location, search } = req.query;
    const where = {};

    if (category) {
      where.category = category;
    }
    if (location) {
      where.location = { [Op.iLike]: `%${location}%` };
    }
    if (search) {
      where.business_name = { [Op.iLike]: `%${search}%` };
    }

    const vendors = await Vendor.findAll({
      where,
      include: [
        { model: User, attributes: ['full_name', 'email'] },
        { model: Package, attributes: ['price'] } // To show price range if needed
      ],
    });

    res.json(vendors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getVendorById = async (req, res) => {
  try {
    const { id } = req.params;
    const vendor = await Vendor.findByPk(id, {
      include: [
        { model: User, attributes: ['full_name', 'email'] },
        { model: Package }
      ],
    });

    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    res.json(vendor);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
