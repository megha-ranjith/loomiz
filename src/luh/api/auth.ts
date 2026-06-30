import { ObjectId } from "mongodb";
import clientPromise from "../lib/mongodb";
import { sendEmail, generateOtpEmail } from "../lib/email";

export interface User {
  _id?: string;
  email: string;
  name: string;
  isVerified: boolean;
  createdAt: Date;
  lastLogin?: Date;
}

type DbUser = Omit<User, "_id"> & { _id?: ObjectId };

export interface OtpRecord {
  _id?: string;
  email: string;
  otp: string;
  expiresAt: Date;
  createdAt: Date;
}

// Generate a 6-digit OTP
export function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Send OTP to email
export async function sendOtpToEmail(
  email: string,
): Promise<{ success: boolean; message: string }> {
  try {
    const client = await clientPromise;
    const db = client.db("luhstyle");
    const otpsCollection = db.collection<OtpRecord>("otps");

    // Generate new OTP
    const otp = generateOtp();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Remove any existing OTPs for this email
    await otpsCollection.deleteMany({ email });

    // Store new OTP
    await otpsCollection.insertOne({
      email,
      otp,
      expiresAt,
      createdAt: new Date(),
    });

    // Send email
    const emailData = generateOtpEmail(otp, email);
    const emailResult = await sendEmail(emailData);

    if (emailResult.success) {
      return { success: true, message: "OTP sent successfully" };
    } else {
      // In demo mode, still return success
      console.log("Demo mode: OTP generated but email not sent");
      return { success: true, message: "OTP generated (demo mode)" };
    }
  } catch (error) {
    console.error("Error sending OTP:", error);
    return { success: false, message: "Failed to send OTP" };
  }
}

// Verify OTP
export async function verifyOtp(
  email: string,
  otp: string,
): Promise<{ success: boolean; message: string; user?: User }> {
  try {
    const client = await clientPromise;
    const db = client.db("luhstyle");
    const otpsCollection = db.collection<OtpRecord>("otps");
    const usersCollection = db.collection<DbUser>("users");

    // Find valid OTP
    const otpRecord = await otpsCollection.findOne({
      email,
      otp,
      expiresAt: { $gt: new Date() },
    });

    if (!otpRecord) {
      return { success: false, message: "Invalid or expired OTP" };
    }

    // Delete used OTP
    await otpsCollection.deleteOne({ _id: otpRecord._id });

    // Check if user exists
    let user = await usersCollection.findOne({ email });

    if (!user) {
      // Create new user
      const result = await usersCollection.insertOne({
        email,
        name: "",
        isVerified: true,
        createdAt: new Date(),
        lastLogin: new Date(),
      });

      user = {
        _id: result.insertedId.toString(),
        email,
        name: "",
        isVerified: true,
        createdAt: new Date(),
        lastLogin: new Date(),
      };
    } else {
      // Update last login
      await usersCollection.updateOne(
        { _id: user._id },
        { $set: { lastLogin: new Date() } },
      );
    }

    return {
      success: true,
      message: "OTP verified successfully",
      user: {
        ...user,
        _id: user._id?.toString(),
      } as User,
    };
  } catch (error) {
    console.error("Error verifying OTP:", error);
    return { success: false, message: "Failed to verify OTP" };
  }
}

// Update user profile
export async function updateUserProfile(
  userId: string,
  updates: Partial<Pick<User, "name">>,
): Promise<{ success: boolean; message: string; user?: User }> {
  try {
    const client = await clientPromise;
    const db = client.db("luhstyle");
    const usersCollection = db.collection<DbUser>("users");

    const result = await usersCollection.findOneAndUpdate(
      { _id: new ObjectId(userId) },
      { $set: updates },
      { returnDocument: "after" },
    );

    if (!result) {
      return { success: false, message: "User not found" };
    }

    return {
      success: true,
      message: "Profile updated successfully",
      user: {
        ...result,
        _id: result._id?.toString(),
      } as User,
    };
  } catch (error) {
    console.error("Error updating profile:", error);
    return { success: false, message: "Failed to update profile" };
  }
}

// Get user by email
export async function getUserByEmail(email: string): Promise<User | null> {
  try {
    const client = await clientPromise;
    const db = client.db("luhstyle");
    const usersCollection = db.collection<DbUser>("users");

    const user = await usersCollection.findOne({ email });

    if (!user) return null;

    return {
      ...user,
      _id: user._id?.toString(),
    } as User;
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
}
