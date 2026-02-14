import connectDB from "@/config/database";
import Message from "@/models/Message";
import { getSessionUser } from "@/util/getSessionUser";

export async function GET() {
  await connectDB();
  const sessionUser = await getSessionUser();
  const userId = sessionUser?.userId;

  if (!userId) {
    return Response.json({ count: 0 });
  }

  const count = await Message.countDocuments({ recipient: userId, read: false });
  return Response.json({ count });
}
