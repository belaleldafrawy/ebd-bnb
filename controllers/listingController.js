
import {
  getAllListings,
  getListingById,
  addListing,
  updateListing,
  removeListing,
} from "../models/Listing.js";

// GET all listings
export async function handleGetAll(req, res) {
  res.json(await getAllListings());
}

// GET one listing
export async function handleGetOne(req, res) {
  const listing = await getListingById(req.params.id);

  if (!listing) {
    return res.status(404).json({ error: "Listing not found" });
  }

  res.json(listing);
}

// POST - Create listing
export async function handleCreate(req, res) {
  const data = req.body || {};

  if (
    !data.title ||
    data.pricePerNight === undefined ||
    data.pricePerNight === null
  ) {
    return res.status(400).json({
      error: "title and pricePerNight are required",
    });
  }

  res.status(201).json(await addListing(data));
}

// PUT - Update listing
export async function handleUpdate(req, res) {
  const data = req.body || {};

  if (
    !data.title ||
    data.pricePerNight === undefined ||
    data.pricePerNight === null
  ) {
    return res.status(400).json({
      error: "title and pricePerNight are required",
    });
  }

  const listing = await updateListing(req.params.id, data);

  if (!listing) {
    return res.status(404).json({ error: "Listing not found" });
  }

  res.json(listing);
}

// DELETE - Remove listing
export async function handleDelete(req, res) {
  const listing = await removeListing(req.params.id);

  if (!listing) {
    return res.status(404).json({ error: "Listing not found" });
  }

  res.status(204).send();
}

