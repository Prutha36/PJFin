"use client";

import React, { useState, useEffect } from "react";
import CreateAccountDrawer from "@/components/create-account-drawer";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { getUserAccounts } from "@/actions/dashboard";
import AccountCard from "./_components/account-card";

function DashboardPage() {
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    const fetchAccounts = async () => {
      const data = await getUserAccounts();
      setAccounts(data);
    };
    fetchAccounts();
  }, []);

  // ✅ when one account is made default, update state so others turn off
  const handleDefaultChange = (defaultId) => {
    setAccounts((prev) =>
      prev.map((acc) => ({
        ...acc,
        isDefault: acc.id === defaultId, // only one is true
      }))
    );
  };

  return (
    <div className="px-5">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <CreateAccountDrawer>
          <Card className="flex flex-col items-center justify-center hover:shadow-md transition-shadow cursor-pointer border-2 border-dashed p-6 text-center">
            <CardContent className="flex flex-col items-center justify-center text-muted-foreground h-full pt-5">
              <Plus className="h-10 w-10 mb-2 text-gray-500" />
              <p className="text-sm font-medium">Add New Account</p>
            </CardContent>
          </Card>
        </CreateAccountDrawer>

        {accounts.length > 0 &&
          accounts.map((account) => (
            <AccountCard
              key={account.id}
              account={account}
              onDefaultChange={handleDefaultChange} // ✅ pass down
            />
          ))}
      </div>
    </div>
  );
}

export default DashboardPage;
