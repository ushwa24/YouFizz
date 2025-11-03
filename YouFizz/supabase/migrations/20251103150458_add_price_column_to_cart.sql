/*
  # Add price column to cart_items table

  1. Changes
    - Add `price` column to `cart_items` table for storing product price per item

  2. Details
    - `price` (numeric, default 0) - price of the product when added to cart
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'cart_items' AND column_name = 'price'
  ) THEN
    ALTER TABLE cart_items ADD COLUMN price numeric DEFAULT 0;
  END IF;
END $$;
