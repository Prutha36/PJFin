
  

  import { currentUser } from "@clerk/nextjs/server";
  
  import { db } from "@/lib/db";
  
  export async function POST(req) {
    try {
      const clerkUser = await currentUser();
  
      if (!clerkUser) {
        return new Response("Unauthorized", { status: 401 });
      }
  
      const body = await req.json();
      const { name, type, balance, isDefault } = body;
  
      // Ensure user exists in DB (lookup by clerkUserId)
      const user = await db.user.upsert({
        where: { clerkUserId: clerkUser.id },
        update: {},
        create: {
          clerkUserId: clerkUser.id,
          email: clerkUser.emailAddresses[0].emailAddress,
          name: clerkUser.fullName,
          imageUrl: clerkUser.imageUrl,
        },
      });

      
  
      // Create account tied to that user
      const account = await db.account.create({
        data: {
          name,
          type,
          balance,
          isDefault,
          userId: user.id, // UUID from DB
        },
      });
  
      return new Response(JSON.stringify(account), { status: 200 });
    } catch (err) {
      console.error("prisma:error ", err);
      return new Response("Internal Server Error", { status: 500 });
    }
  }

  