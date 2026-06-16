"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createProduct } from "@/server/actions/product";
import { ROUTES } from "@/constants/routes";

interface CategoryOption {
  id: string;
  name: string;
}

/** Admin form to create a product. Image is a URL/path (Cloudinary upload optional). */
export function ProductForm({ categories }: { categories: CategoryOption[] }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [image, setImage] = useState("");
  const [uploading, setUploading] = useState(false);

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Upload failed");
        return;
      }
      setImage(data.url);
      toast.success("Image uploaded");
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setPending(true);
    try {
      const res = await createProduct({
        title: form.get("title"),
        description: form.get("description"),
        price: form.get("price"),
        stock: form.get("stock"),
        image: form.get("image"),
        categoryId: form.get("categoryId"),
      });
      if (res.error) {
        toast.error(res.error);
        return;
      }
      toast.success("Product created");
      router.push(ROUTES.admin);
      router.refresh();
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border bg-card p-6">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" required minLength={3} className="mt-1.5" />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          minLength={10}
          className="mt-1.5 w-full rounded-lg border bg-background p-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="price">Price (USD)</Label>
          <Input id="price" name="price" type="number" step="0.01" min="0.01" required className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="stock">Stock</Label>
          <Input id="stock" name="stock" type="number" min="0" defaultValue={100} className="mt-1.5" />
        </div>
      </div>

      <div>
        <Label htmlFor="categoryId">Category</Label>
        <select
          id="categoryId"
          name="categoryId"
          required
          defaultValue=""
          className="mt-1.5 h-10 w-full rounded-md border bg-background px-3 text-sm capitalize outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="" disabled>
            Select a category
          </option>
          {categories.map((c) => (
            <option key={c.id} value={c.id} className="capitalize">
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <Label htmlFor="image">Image URL or path</Label>
        <Input
          id="image"
          name="image"
          required
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="/images/product_1.png or https://…"
          className="mt-1.5"
        />
        <div className="mt-2 flex items-center gap-2">
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={onUpload}
            disabled={uploading}
            className="block w-full text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-sm file:font-medium hover:file:bg-accent"
          />
          {uploading && <span className="text-xs text-muted-foreground">Uploading…</span>}
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Upload via Cloudinary (if configured) or paste a URL/path.
        </p>
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? "Creating…" : "Create product"}
      </Button>
    </form>
  );
}
