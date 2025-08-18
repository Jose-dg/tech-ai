"use client";

import { ChevronLeft, PlusCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

import * as z from "zod";
import axios from "axios";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { Trash } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

// import VariantsTable from "./product-details";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const variantSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1),
  sku: z.string().min(1),
  barcode: z.string().optional(),
  price: z.coerce.number().min(0),
  comparePrice: z.coerce.number().optional(),
  subscriptionOptions: z.string().optional(),
  denomination: z.coerce.number().optional(),
  durationDays: z.coerce.number().optional(),
  sizeId: z.string().optional(),
  colorId: z.string().optional(),
  inventoryQuantity: z.coerce.number().min(0),
  priority: z.coerce.number().min(0).max(5),
  productId: z.string().optional(),
});

type Variant = z.infer<typeof variantSchema>;

const formSchema = z.object({
  images: z.object({ url: z.string() }).array(),
  name: z.string().min(1),
  description: z.string().min(10),
  productType: z.enum(["DIGITAL", "PHYSICAL", "NONE"]),
  categoryId: z.string().min(1),
  isFeatured: z.boolean().default(false),
  isArchived: z.boolean().default(false),
  weightUnit: z.enum(["kg", "lb", "gr"]), 
  weight: z.coerce.number().min(0).optional(),
  taxable: z.boolean().default(true),
  requiresShipping: z.boolean().default(true),  
  variants: z.array(variantSchema),
});

type ProductFormValues = z.infer<typeof formSchema>;

interface ProductFormProps {
//   initialData:
//     | (Product & {
//         images: Image[];
//         variants: ProductVariant[];
//       })
//     | null;
//   categories: Category[];
//   sizes: { id: string; name: string }[];
//   colors: { id: string; name: string }[];
//   typeOptions: { value: string; label: string }[];
}

export default function ProductForm ({

}) {
  const params = useParams();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
//   const [selectedType, setSelectedType] = useState<"PHYSICAL" | "DIGITAL" | "NONE">(initialData?.productType || "NONE");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lb" | "gr">("kg");

  const title = "Create product";
  const description = "Add a new product";
  const toastMessage = "Product created.";
  const action = "Create";


  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
  });

  const {
    fields: variants,
    append: addVariant,
    remove: removeVariant,
  } = useFieldArray({
    control: form.control,
    name: "variants",
  });

  const handleVariantChange = (
    index: number,
    field: keyof Variant,
    value: any
  ) => {
    const updatedVariants = [...form.getValues('variants')];
    updatedVariants[index] = { ...updatedVariants[index], [field]: value };
    form.setValue('variants', updatedVariants);
  };

  const handleAddVariant = () => {
    addVariant({
      name: "",
      sku: "",
      inventoryQuantity: 0,
      price: 0,
      sizeId: "",
      colorId: "",
      denomination: 0,
      durationDays: 0,
      priority: 3,
      productId: params.productId as string
    });
  };

  const handleRemoveVariant = (index: number) => {
    removeVariant(index);
  };

  const onSubmit = async (data: ProductFormValues) => {

    const formData = {
      name: data.name,
      description: data.description,
      productType: data.productType,
      categoryId: data.categoryId,
      isFeatured: data.isFeatured,
      isArchived: data.isArchived,
      weightUnit: data.weightUnit,
      weight: data.weight,
      taxable: data.taxable,
      requiresShipping: data.requiresShipping,
      images: data.images.map((image) => ({ url: image.url })),
      variants: data.variants.map((variant) => ({
        id: variant.id,
        name: variant.name,
        sku: variant.sku,
        barcode: variant.barcode,
        price: variant.price,
        comparePrice: variant.comparePrice,
        subscriptionOptions: variant.subscriptionOptions,
        denomination: variant.denomination,
        durationDays: variant.durationDays,
        sizeId: variant.sizeId,
        colorId: variant.colorId,
        inventoryQuantity: variant.inventoryQuantity,
        priority: variant.priority,
        productId: variant.productId,
      })),
    };

    try {
      setLoading(true);
      // console.log("FormSubmit: ", formData);
      // if (initialData) {
      //   await axios.patch(
      //     `/api/${params.storeId}/products/${params.productId}`,
      //     formData
      //   );
      // } else {
      //   await axios.post(`/api/${params.storeId}/products`, formData);
      // }
      router.refresh();
      router.push(`/${params.storeId}/products`);
      // toast.success(toastMessage);
    } catch (error: any) {
      // toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async () => {
    try {
      setLoading(true);
      await axios.delete(`/api/${params.storeId}/products/${params.productId}`);
      router.refresh();
      router.push(`/${params.storeId}/products`);
      // toast.success("Product deleted.");
    } catch (error: any) {
      // toast.error("Something went wrong.");
    } finally {
      setLoading(false);
      setOpen(false);
    }
  };

  return (
    
    <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
      {/* <AlertModal 
      isOpen={open} 
      onClose={() => setOpen(false)}
      onConfirm={onDelete}
      loading={loading}
    /> */}
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8 w-full"
          autoComplete="off"
        >
          <div className="mx-auto grid max-w-[63rem] flex-1 auto-rows-max gap-4">
          {/* <div className="mx-auto grid max-w-[83rem] flex-1 auto-rows-max gap-4"> */}
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" className="h-7 w-7">
                <ChevronLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
              </Button>
              <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold tracking-tight sm:grow-0">
                New product
              </h1>
              <Badge variant="outline" className="ml-auto sm:ml-0">
                In stock
              </Badge>
              <Trash className="h-4 w-4 mr-2" />
              <div className="hidden items-center gap-2 md:ml-auto md:flex">
                <Button variant="outline" size="sm" onClick={() => router.push(`/${params.storeId}/products`)}>
                  Discard
                </Button>
                <Button size="sm">Save</Button>
              </div>
            </div>
            <div></div>
            <div className="grid gap-4 md:grid-cols-[1fr_250px] lg:grid-cols-3 lg:gap-8">
              <div className="grid auto-rows-max items-start gap-4 lg:col-span-2 lg:gap-8">
                <Card x-chunk="dashboard-07-chunk-0">
                  <CardHeader>
                    <CardTitle>Crédit Details</CardTitle>
                    <CardDescription>
                      Add one o severals intallaments to loan
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6">
                      <div className="grid gap-3">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>UID Credit</FormLabel>
                              <FormControl>
                                <Input
                                  disabled={loading}
                                  placeholder="Product name"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                       {/*      
                       
                      <div className="grid gap-3">
                        <FormField
                          control={form.control}
                          name="description"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel htmlFor="description">
                                Description
                              </FormLabel>
                              <FormControl>
                                <Textarea
                                  id="description"
                                  {...field}
                                  className="min-h-32"
                                /> 
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        /> 
                        
                      </div>
                      */}
                    </div>
                  </CardContent>
                </Card>
                {/* Category */}
                <Card x-chunk="dashboard-07-chunk-2">
                  <CardHeader>
                    <CardTitle>Product features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="grid gap-3">
                        <FormField
                          control={form.control}
                          name="categoryId"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Category</FormLabel>
                              <Select
                                disabled={loading}
                                onValueChange={field.onChange}
                                value={field.value}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue defaultValue={field.value} placeholder="Select a category"/>
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {/* {categories.map((category) => (
                                    <SelectItem key={category.id} value={category.id}>
                                      {category.name}
                                    </SelectItem>
                                  ))} */}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid gap-3">
                        {/* <FormField
                          control={form.control}
                          name="productType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Choose a shipping mode</FormLabel>
                              <Select
                                disabled={loading}
                                onValueChange={(
                                  value: "DIGITAL" | "PHYSICAL"
                                ) => {
                                  field.onChange(value);
                                  setSelectedType(value);
                                }}
                                value={field.value}
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger aria-label="Select subcategory">
                                    <SelectValue
                                      defaultValue={field.value}
                                      placeholder="Select type"
                                    />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="PHYSICAL">
                                    Shipping
                                  </SelectItem>
                                  <SelectItem value="DIGITAL">
                                    Digital
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        /> */}
                      </div>
                    </div>
                    <div className="grid gap-3 mt-3 py-6">
                      <div className="grid grid-cols-2 items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Checkbox id="taxable" />
                          <Label htmlFor="taxable" className="text-sm font-light">
                            Taxable
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Checkbox id="requires-shipping" />
                          <Label htmlFor="requires-shipping" className="text-sm font-light">
                            Requires Shipping
                          </Label>
                        </div>
                      </div>
                    </div>

                    {/* Weight options or template options */}
                    <FormLabel>Weight</FormLabel>
                    <div className="grid grid-cols-2 items-center gap-4">
                      <div className="mt-2 items-center gap-4 space-y-1">
                        <div className="flex-col space-y-2">
                          <RadioGroup value={weightUnit} onValueChange={(value: "kg" | "lb" | "gr") => setWeightUnit(value)}>
                            <div className="flex items-center gap-2">
                              <RadioGroupItem id="unit-lb" value="lb" />
                              <Label htmlFor="unit-lb" className="text-sm font-light">
                                Pounds (lb)
                              </Label>
                            </div>
                            <div className="flex items-center gap-2">
                              <RadioGroupItem id="unit-gr" value="gr" />
                              <Label htmlFor="unit-gr" className="text-sm font-light">
                                Grams (gr)
                              </Label>
                            </div>
                            <div className="flex items-center gap-2">
                              <RadioGroupItem id="unit-kg" value="kg" />
                              <Label htmlFor="unit-kg" className="text-sm font-light">
                                Kilograms (kg)
                              </Label>
                            </div>
                          </RadioGroup>
                          <div>
                            <FormField
                              control={form.control}
                              name="weight"
                              render={({ field }) => (
                                <FormItem>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      disabled={loading}
                                      placeholder="Weight"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                        </div>
                        <div className="grid gap-3">
                          {/* Otros campos */}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="grid auto-rows-max items-start gap-4 lg:gap-8">
                <Card x-chunk="dashboard-07-chunk-3">
                  <CardHeader>
                    <CardTitle>Product Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6">
                      <div className="grid gap-3">
                        <Label htmlFor="status">Status</Label>
                        <Select>
                          <SelectTrigger id="status" aria-label="Select status">
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="published">Active</SelectItem>
                            <SelectItem value="archived">Archived</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card
                  className="overflow-hidden"
                  x-chunk="dashboard-07-chunk-4"
                >
                  <CardHeader>
                    <CardTitle>Product Images</CardTitle>
                    <CardDescription>
                      Lipsum dolor sit amet, consectetur adipiscing elit
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-2">
                      <div className="grid grid-cols-3 gap-2">
                        <FormField
                          control={form.control}
                          name="images"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Images</FormLabel>
                              <FormControl>
                                {/* <ImageUpload
                                  value={field.value.map((image) => image.url)}
                                  disabled={loading}
                                  onChange={(url) =>
                                    field.onChange([...field.value, { url }])
                                  }
                                  onRemove={(url) =>
                                    field.onChange([
                                      ...field.value.filter(
                                        (current) => current.url !== url
                                      ),
                                    ])
                                  }
                                /> */}
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        {/* <button className="flex aspect-square w-full items-center justify-center rounded-md border border-dashed">
                            <Upload className="h-4 w-4 text-muted-foreground" />
                            <span className="sr-only">Upload</span>
                          </button> */}
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card x-chunk="dashboard-07-chunk-5">
                  <CardHeader>
                    <CardTitle>Archive Product</CardTitle>
                    <CardDescription>
                      Lipsum dolor sit amet, consectetur adipiscing elit.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div></div>
                    <Button size="sm" variant="secondary">
                      Archive Product
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
            {/* Stock */}
            <Card x-chunk="dashboard-07-chunk-1">
              <CardHeader>
                <CardTitle>Stock</CardTitle>
                <CardDescription>
                  Lipsum dolor sit amet, consectetur adipiscing elit
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* <VariantsTable
                  variants={variants}
                  onVariantChange={handleVariantChange}
                  onAddVariant={handleAddVariant}
                  onRemoveVariant={handleRemoveVariant}
                  isDigitalProduct={selectedType === "DIGITAL"}
                  sizes={sizes}
                  colors={colors}
                /> */}
              </CardContent>
              <CardFooter className="justify-center border-t p-4">
                <Button size="sm" variant="ghost" className="gap-1" onClick={handleAddVariant}>
                  <PlusCircle className="h-3.5 w-3.5" />
                  Add Variant
                </Button>
              </CardFooter>
            </Card>
          </div>
        </form>
      </Form>
    </main>
  );
};