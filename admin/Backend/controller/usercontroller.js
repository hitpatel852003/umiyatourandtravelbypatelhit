// controller/usercontroller.js
const Contact = require('../model/contactmodel');
const ImageSlides = require('../model/slidesmodel');
const Services = require('../model/servicesmodel');
const Blog = require('../model/blogmodel');
const Review = require('../model/reviewmodel');
const Team = require('../model/teammodel');
const Destination = require('../model/Destinationmodel');
const PackageCard = require('../model/packeagemodel');
const PackageDetails = require('../model/packeagedetials'); // ensure filename matches

// ----------------- Generic CRUD Helpers -----------------
const create = (Model) => async (req, res) => {
  try {
    const data = new Model(req.body);
    await data.save();
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getAll = (Model) => async (req, res) => {
  try {
    const data = await Model.find();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getById = (Model) => async (req, res) => {
  try {
    const data = await Model.findById(req.params.id);
    if (!data) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateById = (Model) => async (req, res) => {
  try {
    const data = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!data) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const deleteById = (Model) => async (req, res) => {
  try {
    const data = await Model.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ error: 'Not found' });
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ----------------- Custom Queries -----------------

const getPackagesByDestinationSlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const destination = await Destination.findOne({ slug });
    if (!destination) return res.status(404).json({ error: 'Destination not found' });
    const packages = await PackageCard.find({ destination: destination._id });
    res.status(200).json({ destination, packages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getPackageDetailsBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const packageCard = await PackageCard.findOne({ slug });
    if (!packageCard) return res.status(404).json({ error: 'Package not found' });
    const details = await PackageDetails.find({ packageId: packageCard._id }).populate('packageId');
    res.status(200).json({ package: packageCard, details });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ----------------- Cascade Deletes -----------------

const deleteDestinationCascade = async (req, res) => {
  try {
    const destinationId = req.params.id;
    const destination = await Destination.findById(destinationId);
    if (!destination) return res.status(404).json({ error: 'Destination not found' });
    const packages = await PackageCard.find({ destination: destinationId });
    const packageIds = packages.map(pkg => pkg._id);
    await PackageDetails.deleteMany({ packageId: { $in: packageIds } });
    await PackageCard.deleteMany({ destination: destinationId });
    await Destination.findByIdAndDelete(destinationId);
    res.status(200).json({ message: 'Destination, packages & details deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deletePackageCascade = async (req, res) => {
  try {
    const packageId = req.params.id;
    const packageCard = await PackageCard.findById(packageId);
    if (!packageCard) return res.status(404).json({ error: 'Package not found' });
    await PackageDetails.deleteMany({ packageId });
    await PackageCard.findByIdAndDelete(packageId);
    res.status(200).json({ message: 'Package & related details deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ----------------- PackageDetails: fixed CRUD + helpers -----------------

const packageDetailsCreate = async (req, res) => {
  try {
    const data = new PackageDetails(req.body);
    await data.save();
    const populated = await data.populate('packageId');
    console.log('[packageDetailsCreate] saved:', populated);
    res.status(201).json(populated);
  } catch (err) {
    console.error('[packageDetailsCreate] error:', err);
    res.status(400).json({ error: err.message });
  }
};

const packageDetailsGetAll = async (req, res) => {
  try {
    const data = await PackageDetails.find().populate('packageId');
    console.log('[packageDetailsGetAll] count:', data.length);
    res.status(200).json(data);
  } catch (err) {
    console.error('[packageDetailsGetAll] error:', err);
    res.status(500).json({ error: err.message });
  }
};

const packageDetailsGetById = async (req, res) => {
  try {
    const data = await PackageDetails.findById(req.params.id).populate('packageId');
    if (!data) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(data);
  } catch (err) {
    console.error('[packageDetailsGetById] error:', err);
    res.status(500).json({ error: err.message });
  }
};

// NEW: get details by packageId (direct endpoint)
const packageDetailsGetByPackageId = async (req, res) => {
  try {
    const { packageId } = req.params;
    const details = await PackageDetails.find({ packageId }).populate('packageId');
    console.log(`[packageDetailsGetByPackageId] packageId=${packageId} count=${details.length}`);
    res.status(200).json(details);
  } catch (err) {
    console.error('[packageDetailsGetByPackageId] error:', err);
    res.status(500).json({ error: err.message });
  }
};

const packageDetailsUpdateById = async (req, res) => {
  try {
    const data = await PackageDetails.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('packageId');
    if (!data) return res.status(404).json({ error: 'Not found' });
    console.log('[packageDetailsUpdateById] updated:', data);
    res.status(200).json(data);
  } catch (err) {
    console.error('[packageDetailsUpdateById] error:', err);
    res.status(400).json({ error: err.message });
  }
};

const packageDetailsDeleteById = async (req, res) => {
  try {
    const data = await PackageDetails.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ error: 'Not found' });
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (err) {
    console.error('[packageDetailsDeleteById] error:', err);
    res.status(500).json({ error: err.message });
  }
};

// ----------------- Export Controller -----------------
module.exports = {
  contact: { getAll: getAll(Contact), deleteById: deleteById(Contact) },
  imageslides: { create: create(ImageSlides), getAll: getAll(ImageSlides), updateById: updateById(ImageSlides), deleteById: deleteById(ImageSlides) },
  services: { create: create(Services), getAll: getAll(Services), updateById: updateById(Services), deleteById: deleteById(Services) },
  blog: { create: create(Blog), getAll: getAll(Blog), updateById: updateById(Blog), deleteById: deleteById(Blog) },
  review: { create: create(Review), getAll: getAll(Review), updateById: updateById(Review), deleteById: deleteById(Review) },
  team: { create: create(Team), getAll: getAll(Team), updateById: updateById(Team), deleteById: deleteById(Team) },
  destination: { create: create(Destination), getAll: getAll(Destination), updateById: updateById(Destination), deleteCascade: deleteDestinationCascade, getPackagesBySlug: getPackagesByDestinationSlug },
  packageCard: { create: create(PackageCard), getAll: getAll(PackageCard), getById: getById(PackageCard), updateById: updateById(PackageCard), deleteCascade: deletePackageCascade, getDetailsBySlug: getPackageDetailsBySlug },
  packageDetails: {
    create: packageDetailsCreate,
    getAll: packageDetailsGetAll,
    getById: packageDetailsGetById,
    getByPackageId: packageDetailsGetByPackageId, // new
    updateById: packageDetailsUpdateById,
    deleteById: packageDetailsDeleteById,
  }
};
