import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { seedEvents } from "./data/seed-events.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    await Event.deleteMany({});
    await User.deleteMany({});

    const passwordHash = await bcrypt.hash("Seed123456!", 10);
    const seedUser = await User.create({
      name: "Seed Kullanıcısı",
      email: "seed@kampus.edu.tr",
      passwordHash,
    });

    const eventsWithOwner = seedEvents.map((event) => ({
      ...event,
      owner: seedUser._id,
    }));

    const inserted = await Event.insertMany(eventsWithOwner);
    console.log(`${inserted.length} etkinlik eklendi`);
  } catch (err) {
    console.error("Seed hatası:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();