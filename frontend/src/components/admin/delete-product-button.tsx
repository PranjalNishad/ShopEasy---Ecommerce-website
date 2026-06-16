"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { deleteProduct } from "@/server/actions/product";

export function DeleteProductButton({ id }: { id: number }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const onDelete = async () => {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    setPending(true);
    try {
      const res = await deleteProduct(id);
      if (res.error) {
        toast.error(res.error);
        return;
      }
      toast.success("Product deleted");
      router.refresh();
    } finally {
      setPending(false);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onDelete}
      disabled={pending}
      aria-label="Delete product"
      className="text-destructive hover:text-destructive"
    >
      <Trash2 className="size-4" />
    </Button>
  );
}
