import dbConnect from "../lib/dbConnect.js";
import Destination from "../models/Destination.js";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    try {
      const destinations = await Destination.find({});
      res.status(200).json(destinations);
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch destinations" });
    }
  } else if (req.method === "POST") {
    try {
      const newDestination = new Destination(req.body);
      await newDestination.save();
      res.status(201).json(newDestination);
    } catch (err) {
      res.status(400).json({ error: "Failed to create destination" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
