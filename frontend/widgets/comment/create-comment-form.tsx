import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { FormProvider, useForm } from "react-hook-form";
import Avatar from "../profile/avatar";

export default function CreateCommentForm() {
  const form = useForm({});
  return (
    <FormProvider {...form}>
      <form className="mt-4 w-full space-y-4">
        <div className="flex items-center gap-4">
          <Avatar size="sm" />
          <Input size="sm" name="content" placeholder="Woran denkst du?" />
        </div>
        <div className="flex w-1/2 items-center gap-4">
          <Button className="w-1/2" variant="primary">
            Senden
          </Button>
          <Button className="w-1/2" variant="secondary">
            Abbrechen
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
