
import mongoose from "mongoose";

// The shape of one listing
const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
});

// The model
const Listing = mongoose.model("Listing", listingSchema);

// Get all listings
export async function getAllListings() {
  return Listing.find();
}

// Get one listing
export async function getListingById(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  return Listing.findById(id);
}

// Add a listing
export async function addListing(data) {
  return Listing.create(data);
}

// Update a listing
export async function updateListing(id, data) {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  return Listing.findByIdAndUpdate(id, data, { new: true });
}

// Delete a listing
export async function removeListing(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  return Listing.findByIdAndDelete(id);
}
