"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import type { CartItem } from "@shopeasy/backend/types";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "@/components/common/quantity-stepper";
import { ProductRating } from "@/components/product/product-rating";
import { formatPrice } from "@/lib/format";
import { ROUTES } from "@/constants/routes";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

export function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemRowProps) {
  return (
    <li className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center">
      <Link
        href={ROUTES.productDetail(item.id)}
        className="relative size-24 shrink-0 overflow-hidden rounded-lg border bg-card"
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="96px"
          className="object-contain p-2"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <Link
          href={ROUTES.productDetail(item.id)}
          className="line-clamp-2 font-semibold hover:text-primary"
        >
          {item.title}
        </Link>
        <p className="text-sm capitalize text-muted-foreground">{item.category}</p>
        <ProductRating value={item.rating.rate} count={item.rating.count} size={14} className="mt-1" />
        <p className="mt-1 text-sm text-muted-foreground">
          {formatPrice(item.price)} each
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
        <QuantityStepper
          value={item.quantity}
          onChange={(q) => onUpdateQuantity(item.id, q)}
        />
        <div className="text-right">
          <div className="font-bold">{formatPrice(item.price * item.quantity)}</div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRemove(item.id)}
            className="gap-1 px-2 text-destructive hover:text-destructive"
          >
            <Trash2 className="size-4" /> Remove
          </Button>
        </div>
      </div>
    </li>
  );
}
