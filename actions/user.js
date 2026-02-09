import { db } from "@/libs/prisma";
import bcrypt from "bcrypt";
export async function createUser({ email, name, password }) {
  try {
    const existingUser = await db.user.findUnique({ where: { email } });

    if (existingUser) {
      return { success: false, data: "User Already Exist" };
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await db.user.create({
      data: { name, email, password: hashedPassword },
    });
    return { success: true, data: newUser };
  } catch (error) {
    console.log("Error : " + error);
    return { success: false, data: "Something Went Wrong While Adding User" };
  }
}

export async function fetchUser({ email, password }) {
  try {
    const existingUser = await db.user.findUnique({ where: { email } });
    if (!existingUser) {
      return { success: false, data: "User Doesn't Exist" };
    }
    const unhashedPassword =await bcrypt.compare(password,existingUser.password)
     if (!unhashedPassword) {
      return { success: false, data: "Wrong Password" };
    }
    return { success: true, data: existingUser };
  } catch (error) {
    console.log("Error : " + error);
    return { success: false, data: "Something Went Wrong while Fetching User" };
  }
}
