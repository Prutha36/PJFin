"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { updateDefaultAccount } from "@/actions/accounts";

const AccountCard = ({ account, onDefaultChange }) => {
  const { name, type, balance, id, isDefault } = account;

  const [loading, setLoading] = useState(false);

  const handleDefaultChange = async (nextChecked) => {
    if (isDefault && !nextChecked) {
      toast.warning("You need at least 1 default account");
      return;
    }

    setLoading(true);
    try {
      const result = await updateDefaultAccount(id);
      if (result.success) {
        toast.success("Default account updated successfully");

        // ✅ Notify parent to update all cards
        if (onDefaultChange) {
          onDefaultChange(id);
        }
      } else {
        toast.error(result.error || "Failed to update default account");
      }
    } catch (err) {
      toast.error(err.message || "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow group relative">
      <Link href={`/account/${id}`}>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium capitalize">{name}</CardTitle>
          <Switch
            checked={isDefault}   // ✅ controlled from parent only
            onCheckedChange={handleDefaultChange}
            disabled={loading}
          />
        </CardHeader>

        <CardContent>
          <div className="text-2xl font-bold">
            ${parseFloat(balance).toFixed(2)}
          </div>
          <p className="text-xs text-muted-foreground">
            {type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()} Account
          </p>
        </CardContent>

        <CardFooter className="flex justify-between text-sm text-muted-foreground">
          <div className="flex items-center">
            <ArrowUpRight className="mr-1 h-4 w-4 text-green-500" />
            Income
          </div>
          <div className="flex items-center">
            <ArrowDownRight className="mr-1 h-4 w-4 text-red-500" />
            Expense
          </div>
        </CardFooter>
      </Link>
    </Card>
  );
};

export default AccountCard;
