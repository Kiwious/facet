"use client";

import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import Divider from "@/components/ui/divider";
import { MeQuery, useSignOutMutation } from "@/graphql/generated";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface Props {
  user: MeQuery["me"];
}

export default function ProfileMenu({ user }: Props) {
  const queryClient = useQueryClient();
  const router = useRouter();

  function handleSignedOut() {
    queryClient.resetQueries({ queryKey: ["Me"] });
    router.push("/");
  }

  const { mutate } = useSignOutMutation({
    onSuccess: handleSignedOut,
    onError: (error) => {
      if (error.message === "Unauthorized") handleSignedOut();
      else toast.error("Ausloggen fehlgeschlagen.");
    },
  });

  const MENU = [
    {
      label: "Ausloggen",
      icon: LogOut,
      onClick: () => mutate({}),
    },
  ];

  return (
    <Card className="absolute w-100 right-10 p-2 rounded-xl">
      <Button variant="ghost" className="flex flex-col items-start text-left">
        <div>{user.username}</div>
        <div>{user.email}</div>
      </Button>
      <Divider />
      {MENU.map((item, i) => (
        <Button
          key={`${item.label}-${i}`}
          className="flex items-center justify-start font-normal"
          variant="ghost"
          onClick={item.onClick}
        >
          <item.icon />
          {item.label}
        </Button>
      ))}
    </Card>
  );
}
