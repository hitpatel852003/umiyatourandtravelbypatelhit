const contact = require('../model/contactmodel');
const imageslides = require('../model/slidesmodel');
const services = require('../model/servicesmodel');
const blog = require('../model/blogmodel');
const review = require('../model/reviewmodel');
const team = require('../model/teammodel');
const destination = require('../model/Destinationmodel');
const packageCard = require('../model/packeagemodel');
const packageDetils = require('../model/packeagedetials');


exports.gethome = async (req, res) => {
  try {
    const Services = await services.find();
    const Blog = await blog.find();
    const Review = await review.find();
    const Destination = await destination.find();

    res.status(200).json({
      Services,
      Blog,
      Review,
      Destination
    });
  } catch (error) {
    console.error('Error in gethome:', error);
    res.status(500).json({ message: 'Server error' });
  }
}

exports.getabout = async (req, res) => {
  const Team = await team.find();
  res.json({ 
    Team 
  });
}

exports.getpackage = async (req, res) => {
  const Destination = await destination.find();
  const Package = await packageCard.find().populate('destination');
  const PackageDetils = await packageDetils.find();
  res.json({ 
    Destination, 
    Package, 
    PackageDetils 
  });
}

exports.getblog = async (req, res) => {
  const Blog = await blog.find();
  res.json({ 
    Blog 
  });
}

// exports.getcontact = async (req, res) => {
//   const ImageSlide = await imageslides.find();
//   res.json({ ImageSlide });
// }

exports.postcontact = async (req, res) => {
  const { name, email, subject, message } = req.body;
  const Contact = new contact({ name, email, subject, message });
  await Contact.save();
  res.status(201).json(Contact);
}

exports.getPackageByDestination = async (req, res) => {
  try {
    const slug = req.params.slug.toLowerCase(); // 👈 make sure slug is lowercase
    console.log('✅ Requested slug:', slug);

    const destinationDoc = await destination.findOne({ slug });
    console.log('📍 Destination:', destinationDoc);

    if (!destinationDoc) {
      return res.status(404).json({ message: 'Destination not found' });
    }

    const packages = await packageCard.find({ destination: destinationDoc._id }).populate('destination');
    console.log('📦 Packages found:', packages.length);

    if (!packages || packages.length === 0) {
      return res.status(404).json({ message: 'No packages found for this destination' });
    }

    res.status(200).json({ packages });

  } catch (err) {
    console.error('❌ Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

exports.getPackageDetilas = async (req, res) => {
  try {
    const slug = req.params.slug.toLowerCase();
    console.log('✅ Requested package slug:', slug);

    const packageDoc = await packageCard.findOne({ slug }); // ✅ This is correct
    console.log(" hit patel Package Detilas", packageDoc);
    if (!packageDoc) {
      return res.status(404).json({ message: 'Package not found' });
    }

    const packageDetails = await packageDetils.findOne({ package: packageDoc._id }).populate('package');
    console.log("hit patel", packageDetails)
    if (!packageDetails) {
      return res.status(404).json({ message: 'Package details not found' });
    }

    res.status(200).json({ package: packageDoc, details: packageDetails });

  } catch (err) {
    console.error('❌ Error in getPackageDetilas:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getImageSlider = async (req, res) => {
  try {
    const ImageSlider = await imageslides.find();
    res.status(200).json({ ImageSlider });
  } catch (error) {
    console.error('Error in getimageslider:', error);
    res.status(500).json({ message: 'Server error' });
  }
}