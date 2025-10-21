"use server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const serializeTransaction = (obj) => {
    const serialized = { ...obj };

    if (obj.balance) {
        serialized.balance = obj.balance.toNumber();
    }

    if (obj.amount) {
        serialized.amount = obj.amount.toNumber();
    }

    return serialized;
};

export async function updateDefaultAccount(accountId) {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where: { clerkUserId: userId }
        });

        if (!user) {
            throw new Error("User not found");
        }

        // ✅ Extra safeguard: ensure account belongs to user
        const targetAccount = await db.account.findUnique({
            where: { id: accountId }
        });

        if (!targetAccount || targetAccount.userId !== user.id) {
            throw new Error("Account not found or unauthorized");
        }

        // Turn off all existing defaults
        await db.account.updateMany({
            where: { userId: user.id, isDefault: true },
            data: { isDefault: false },
        });

        // Set the chosen account as default
        const account = await db.account.update({
            where: {
                id: accountId,
                userId: user.id,
            },
            data: { isDefault: true },
        });

        // ✅ Make sure the updated account is serialized correctly
        const serialized = serializeTransaction(account);

        // Refresh dashboard
        revalidatePath("/dashboard");

        return { success: true, data: serialized };
    } catch (error) {
        // ✅ Log error for debugging
        console.error("❌ updateDefaultAccount error:", error);
        return { success: false, error: error.message };
    }
}


export async function getAccountWithTransactions(accountId){
    const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where: { clerkUserId: userId }
        });

        if (!user) {
            throw new Error("User not found");
        }

        const account = await db.account.findUnique({
            where:{id: accountId, userId:user.id},
            include:{
                transactions:{
                    orderBy:{date:"desc"},
                },
                _count:{
                    select:{transactions:true},
                },
            },
        });

        if (!account) return null;

        return{
            ...serializeTransaction(account),
            transactions:account.transactions.map(serializeTransaction),
        };
}